import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth/auth.service';
import { Router, RouterLink } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { Cart, CartItem, UpdateCartItem } from '../../entity/Cart';
import { Subscription } from 'rxjs/internal/Subscription';
import { CartService } from '../../service/cart.service';
import { showResponseSuccess } from '../response/sweetAlert';
import { HttpClient } from '@angular/common/http';
import { BookService } from '../../service/book.service';

@Component({
  selector: 'header-component',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit, OnDestroy {
  txtSearch = '';
  cart: Cart | null = null;
  getCarts: Subscription;
  updateCart: Subscription;
  cartUpdated: Subscription;
  authSub: Subscription;
  total: number = 0;
  isAuthenticated = false;
  bookService = inject(BookService);
  titles: string[] = [];
  notifications: string[] = [];
  constructor(
    public authService: AuthService,
    private router: Router,
    public cookieService: CookieService,
    public cartService: CartService,
    private http: HttpClient,
  ) {
    this.getCarts = new Subscription();
    this.updateCart = new Subscription();
    this.cartUpdated = new Subscription();
    this.authSub = new Subscription();
  }

  searchValue(strSearch: string) {
    this.txtSearch = strSearch;
  }

  ngOnInit(): void {
    this.authSub = this.authService.isAuthenticated$.subscribe((isAuth) => {
      this.isAuthenticated = isAuth;
      if (isAuth) {
        this.getCartsUsername();
      } else {
        this.cart = null;
        this.total = 0;
      }
    });
    this.authService.checkAuthStatus().subscribe();
    this.cartUpdated = this.cartService.cartUpdated$.subscribe(() => {
      if (this.isAuthenticated) {
        this.getCartsUsername();
      }
    });
  }

  ngOnDestroy(): void {
    this.getCarts.unsubscribe();
    this.updateCart.unsubscribe();
    this.cartUpdated.unsubscribe();
    this.authSub.unsubscribe();
  }

  isClickFormLogin() {
    // this.cookieService.set('isFormLogin', String(true));
  }

  logout() {
    this.http
      .post<any>(
        'http://localhost:5000/api/v1/auth/logout',
        {},
        { withCredentials: true },
      )
      .subscribe({
        next: (v: any) => {
          showResponseSuccess(v.message);
        },
      });
    this.authService.logout();
    this.router.navigate(['/']);
  }

  updateTotal(item: CartItem) {
    this.recalculateTotal();
    const token = this.authService.getToken();
    const updateItem: UpdateCartItem = {
      cartDto: {
        username: this.currentUsername(),
        createAt: this.cart?.createAt!,
      },
      bookName: item.title,
      quantity: item.quantity,
      cartItemId: item.cartItemId,
    };

    this.updateCart = this.cartService
      .updateCart(this.cart?.cartId!, updateItem, token)
      .subscribe();
  }

  getCartsUsername() {
    const username = this.currentUsername();
    if (!username) {
      return;
    }
    this.getCarts = this.cartService
      .getCartByUsername(username)
      .subscribe({
        next: (data) => {
          this.cart = data?.data ?? null;
          this.recalculateTotal();
        },
        error: () => {
          this.cart = null;
          this.total = 0;
        },
      });
  }

  private currentUsername(): string {
    return localStorage.getItem('username') ?? this.authService.getUsername();
  }

  private recalculateTotal() {
    this.total =
      this.cart?.cartItems?.reduce(
        (acc, item) => acc + Number(item.price) * Number(item.quantity),
        0,
      ) ?? 0;
  }

  onSearch() {
    this.bookService
      .getBooksSearchSuggestions(this.txtSearch ?? '')
      .subscribe((data) => {
        this.titles = data.data ?? [];
      });
  }
}
