import { CreateCartItem, UpdateCartItem } from '../entity/Cart';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ResponseData } from '../app/response/ResponseData';
import { Observable } from 'rxjs/internal/Observable';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { Cart } from '../entity/Cart';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartUpdatedSource = new BehaviorSubject<void>(undefined);
  cartUpdated$ = this.cartUpdatedSource.asObservable();

  constructor(private http: HttpClient) {}

  getCartByUsername(username: string): Observable<ResponseData<Cart>> {
    return this.http.get<any>(`http://localhost:5000/carts/${username}`, {
      withCredentials: true,
    });
  }

  addCart(createCartItem: CreateCartItem, token?: string) {
    return this.http.post<any>(
      `http://localhost:5000/cartitems`,
      createCartItem,
      {
        headers: this.authHeader(token),
        withCredentials: true,
      },
    );
  }

  updateCart(cartId: string, updateCartItem: UpdateCartItem, token?: string) {
    return this.http.patch<any>(
      `http://localhost:5000/cartitems/${cartId}`,
      updateCartItem,
      {
        headers: this.authHeader(token),
        withCredentials: true,
      },
    );
  }

  notifyCartUpdated() {
    this.cartUpdatedSource.next();
  }

  private authHeader(token?: string): HttpHeaders {
    return token
      ? new HttpHeaders().set('Authorization', `Bearer ${token}`)
      : new HttpHeaders();
  }
}
