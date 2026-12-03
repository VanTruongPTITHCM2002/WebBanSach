import { CommonModule, CurrencyPipe, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Order } from '../../entity/Order';
import { OrderService } from '../../service/order.service';
import { getOrderMethodPay, getOrderStatusInfo } from '../../utils/order.utils';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-customer-orders',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css',
})
export class CustomerOrdersComponent implements OnInit, OnDestroy {
  orders: Order[] = [];
  loading = true;
  expandedOrderId: string | null = null;
  loadingDetailsId: string | null = null;
  private subscriptions = new Subscription();

  constructor(
    private authService: AuthService,
    private orderService: OrderService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: object,
  ) {}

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
        this.loadOrders();
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  getStatus(status: number) {
    return getOrderStatusInfo(status);
  }

  getPayment(methodPay: string) {
    return getOrderMethodPay(methodPay);
  }

  toggleDetails(order: Order): void {
    if (this.expandedOrderId === order.orderId) {
      this.expandedOrderId = null;
      return;
    }

    this.expandedOrderId = order.orderId;
    if (order.orderdetails?.length) {
      return;
    }

    this.loadingDetailsId = order.orderId;
    this.subscriptions.add(
      this.orderService.getOrderById(order.orderId).subscribe({
        next: (response) => {
          order.orderdetails = response?.data?.orderdetails ?? [];
          this.loadingDetailsId = null;
        },
        error: () => {
          this.loadingDetailsId = null;
        },
      }),
    );
  }

  private loadOrders(): void {
    const username = this.authService.getUsername();
    if (!username) {
      this.loading = false;
      this.router.navigate(['/auth/login']);
      return;
    }

    this.loading = true;
    this.subscriptions.add(
      this.orderService.getOrdersByUsername(username).subscribe({
        next: (response) => {
          this.orders = response?.data?.content ?? [];
          this.loading = false;
        },
        error: () => {
          this.orders = [];
          this.loading = false;
        },
      }),
    );
  }
}
