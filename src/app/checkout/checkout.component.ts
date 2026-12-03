import { CommonModule, CurrencyPipe, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Cart } from '../../entity/Cart';
import { CartService } from '../../service/cart.service';
import { OrderService } from '../../service/order.service';
import { AuthService } from '../auth/auth.service';
import {
  showResponseFailure,
  showResponseSuccess,
} from '../response/sweetAlert';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe, RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit, OnDestroy {
  cart: Cart | null = null;
  loading = true;
  submitting = false;
  customer = {
    customerName: '',
    phone: '',
    address: '',
    methodPay: 'COD',
  };
  private subscriptions = new Subscription();

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: object,
  ) {}

  get total(): number {
    return (
      this.cart?.cartItems?.reduce(
        (sum, item) => sum + Number(item.price) * Number(item.quantity),
        0,
      ) ?? 0
    );
  }

  get itemCount(): number {
    return (
      this.cart?.cartItems?.reduce(
        (sum, item) => sum + Number(item.quantity),
        0,
      ) ?? 0
    );
  }

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      this.loading = false;
      return;
    }

    this.subscriptions.add(
      this.authService.checkAuthStatus().subscribe((isAuthenticated) => {
        if (!isAuthenticated) {
          this.router.navigate(['/auth/login']);
          return;
        }
        this.loadCart();
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  submit(form: NgForm): void {
    if (form.invalid) {
      showResponseFailure('Vui lòng nhập đầy đủ thông tin nhận hàng');
      return;
    }

    const username = this.authService.getUsername();
    if (!username) {
      this.router.navigate(['/auth/login']);
      return;
    }

    if (!this.cart?.cartId || !this.cart.cartItems?.length) {
      showResponseFailure('Giỏ hàng của bạn đang trống');
      return;
    }

    this.submitting = true;
    this.subscriptions.add(
      this.orderService
        .createOrderFromCart({
          username,
          cartId: this.cart.cartId,
          methodPay: this.customer.methodPay,
          customerName: this.customer.customerName.trim(),
          phone: this.customer.phone.trim(),
          address: this.customer.address.trim(),
        })
        .subscribe({
          next: (response) => {
            this.submitting = false;
            if (response?.success === false || response?.statusCode >= 400) {
              showResponseFailure(
                response?.message ?? 'Đặt hàng thất bại, vui lòng thử lại',
              );
              return;
            }

            showResponseSuccess(
              response?.message ?? 'Đặt hàng thành công',
            );
            this.cartService.notifyCartUpdated();
            this.router.navigate(['/orders'], {
              queryParams: { placed: response?.data?.orderId },
            });
          },
          error: (error) => {
            this.submitting = false;
            showResponseFailure(
              error?.error?.message ?? 'Đặt hàng thất bại, vui lòng thử lại',
            );
          },
        }),
    );
  }

  private loadCart(): void {
    const username = this.authService.getUsername();
    if (!username) {
      this.router.navigate(['/auth/login']);
      return;
    }

    this.loading = true;
    this.subscriptions.add(
      this.cartService.getCartByUsername(username).subscribe({
        next: (response) => {
          this.cart = response?.data ?? null;
          this.loading = false;
        },
        error: () => {
          this.cart = null;
          this.loading = false;
        },
      }),
    );
  }
}
