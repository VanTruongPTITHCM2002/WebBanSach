import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { CartService } from '../../service/cart.service';
import { Subscription } from 'rxjs';
import { Book, BookResponse } from '../../entity/Book';
import { BookService } from '../../service/book.service';
import { CookieService } from 'ngx-cookie-service';
import { CreateCartItem } from '../../entity/Cart';
import { FormsModule } from '@angular/forms';
import { showResponseFailure, showResponseSuccess } from '../response/sweetAlert';

@Component({
  selector: 'app-book',
  standalone: true,
  imports: [FormsModule, CurrencyPipe, CommonModule],
  templateUrl: './book.component.html',
  styleUrl: './book.component.css',
})
export class BookComponent implements OnInit {
  title = '';
  addCart: Subscription;
  quantity: number = 1;
  getBookById: Subscription;
  book: BookResponse = {
    bookid: 0,
    title: '',
    price: 0,
    stock: 0,
    status: true,
    images: [],
    thumbnail:'',
    authorName:'',
    publisherName:'',
    categoryName:'',
    authorId: '',
    category: '',
    publisherId: '',
  };
  constructor(
    private router: Router,
    private authService: AuthService,
    private bookService: BookService,
    private route: ActivatedRoute,
    private cartService: CartService,
    private cookieService: CookieService,
  ) {
    this.addCart = new Subscription();
    this.getBookById = new Subscription();
  }
  comment: string | null = null;
  ngOnInit(): void {
    this.title = history.state.title;
    const id = this.route.snapshot.paramMap.get('id');
    this.getBookById = this.bookService
      .getBookById(id!)
      .subscribe((data) => (this.book = data.data!));
  }

  addCartBook(book: BookResponse): void {
    this.addToCart(book, () => {});
  }

  buyBook(book: BookResponse) {
    this.addToCart(book, () => this.router.navigate(['/checkout']));
  }

  private addToCart(book: BookResponse, onSuccess: () => void): void {
    const username = this.authService.getUsername();
    if (!username || !this.authService.isAuthenticated) {
      this.router.navigate(['/auth/login']);
      return;
    }

    if (!book.status || Number(book.stock) < Number(this.quantity)) {
      showResponseFailure('Sách đã hết hàng hoặc không đủ số lượng');
      return;
    }

    const createCartItem: CreateCartItem = {
      cartDto: { username },
      bookName: book.title,
      quantity: Number(this.quantity),
    };

    this.addCart = this.cartService
      .addCart(createCartItem, this.cookieService.get('token'))
      .subscribe({
        next: (data: any) => {
          if (data?.success === false || data?.statusCode >= 400) {
            showResponseFailure(data.message ?? 'Thêm vào giỏ hàng thất bại');
            return;
          }
          showResponseSuccess(data?.message ?? 'Thêm vào giỏ hàng thành công');
          this.cartService.notifyCartUpdated();
          onSuccess();
        },
        error: () => showResponseFailure('Thêm vào giỏ hàng thất bại'),
      });
  }

  trackByIndex (index: number) {
    return index;
  }
}
