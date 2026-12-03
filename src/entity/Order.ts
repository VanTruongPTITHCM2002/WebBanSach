import { OrderDetail } from "./OrderDetail";

export interface Order{
    orderId: string,
    username: string;
    fullName: string
    orderdetails?: OrderDetail[];
    orderDate: Date,
    totalAmount: number,
    methodPay: string,
    status: number,
    customerName?: string,
    phone?: string,
    address?: string
}

export interface CreateOrderDto {
    username: string,
    orderDate: Date,
    totalAmount: number,
    methodPay: string,
}