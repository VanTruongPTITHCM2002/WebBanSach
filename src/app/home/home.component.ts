import { CommonModule, CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Book } from '../../entity/Book';
import { BookService } from '../../service/book.service';
import { CategoryService } from '../../service/category.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgFor, NgIf, CurrencyPipe, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit, OnDestroy {
  booksByBuys: Book[] = [];
  allBooks: Book[] = [];
  categories: { categoryId: string; name: string }[] = [];
  showAllCategories = false;
  readonly categoryLimit = 6;

  get visibleCategories() {
    return this.showAllCategories
      ? this.categories
      : this.categories.slice(0, this.categoryLimit);
  }

  toggleCategories() {
    this.showAllCategories = !this.showAllCategories;
  }
  
  getBookSub: Subscription = new Subscription();
  getAllBookSub: Subscription = new Subscription();
  getCategorySub: Subscription = new Subscription();

  images: string[] = [
    'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80'
  ];

  constructor(
    private categoryService: CategoryService,
    private bookService: BookService
  ) {}

  ngOnInit(): void {
    
    this.getCategorySub = this.categoryService.getCategoriesNotPaginate().subscribe({
      next: (res) => {
        this.categories = res?.data ?? [];
      },
      error: (err) => {
        console.error('Không tải được danh mục:', err);
      }
    });

    this.getBookSub = this.bookService.getBooksByBuys().subscribe({
      next: (res) => {
        this.booksByBuys = res?.data ?? [];
      },
      error: (err) => {
        console.error('Không tải được sách bán chạy:', err);
      }
    });

    this.getAllBookSub = this.bookService.getBooks(1, 12).subscribe({
      next: (res) => {
        this.allBooks = res?.data ?? [];
      },
      error: (err) => {
        console.error('Không tải được danh sách sách:', err);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.getBookSub) this.getBookSub.unsubscribe();
    if (this.getAllBookSub) this.getAllBookSub.unsubscribe();
    if (this.getCategorySub) this.getCategorySub.unsubscribe();
  }
}


