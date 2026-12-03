import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { ResponseData } from "../app/response/ResponseData";
import { Order } from "../entity/Order";
import { Injectable } from "@angular/core";

export interface CreateOrderFromCartDto {
  username: string;
  cartId: string;
  methodPay: string;
  customerName?: string;
  phone?: string;
  address?: string;
}

@Injectable({
    providedIn: 'root',
})
export class OrderService {
    static readonly API_ORDER_URL = 'http://localhost:5000';
    constructor(private http:HttpClient){}

    getOrders(page: number, size: number): Observable<any>{
        return this.http.get<any>(`${OrderService.API_ORDER_URL}/orders?page=${page}&size=${size}`,{withCredentials: true});
    }

    getOrdersByUsername(username: string, page: number = 1, size: number = 50): Observable<any>{
        return this.http.get<any>(
          `${OrderService.API_ORDER_URL}/orders/user/${encodeURIComponent(username)}?page=${page}&size=${size}`,
          { withCredentials: true },
        );
    }

    getOrderById(orderId: string): Observable<ResponseData<Order>>{
        return this.http.get<any>(`${OrderService.API_ORDER_URL}/orders/${orderId}`, {withCredentials: true});
    }

    updateOrder(orderId: string, status: number):Observable<ResponseData<Order>>{
        return this.http.patch<any>(`${OrderService.API_ORDER_URL}/orders/${orderId}`, {status: status}, {withCredentials: true});
    }

    createOrderFromCart(dto: CreateOrderFromCartDto): Observable<any>{
        return this.http.post<any>(
          `${OrderService.API_ORDER_URL}/orderdetail`,
          dto,
          { withCredentials: true },
        );
    }

    getSumOrders (): Observable<any>{
        return this.http.get<any>(`${OrderService.API_ORDER_URL}/orders/sum`);
    }

    getRevenueLastDay(days: number): Observable<any>{
        return this.http.get<any>(`${OrderService.API_ORDER_URL}/orders/revenue/last-day?day=${days}`);
    }

    getTopFiveBooksBestSelling (): Observable<any>{
        return this.http.get<any>(`${OrderService.API_ORDER_URL}/orderdetail/top/books`);
    }
}
