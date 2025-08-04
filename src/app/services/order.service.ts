import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order, OrderStatus } from '../models/order.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private apiUrl = `${environment.apiUrl}/orders`;

  constructor(private http: HttpClient) {}

  processOrder(orderData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/process`, orderData);
  }

  getOrder(orderId: string): Observable<Order> {
    return this.http.get<Order>(`${this.apiUrl}/${orderId}`);
  }

  getOrderByOrderId(orderId: string): Observable<Order> {
    return this.http.get<Order>(`${this.apiUrl}/by-order-id/${orderId}`);
  }

  getAllOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(this.apiUrl);
  }

  updateOrderStatus(orderId: string, status: OrderStatus): Observable<Order> {
    return this.http.put<Order>(`${this.apiUrl}/${orderId}/status`, { status });
  }

  cancelOrder(orderId: string, reason?: string): Observable<Order> {
    return this.http.delete<Order>(`${this.apiUrl}/${orderId}`, {
      body: { reason },
    });
  }

  getOrderConfirmation(orderId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${orderId}/confirmation`);
  }

  getOrderStatus(orderId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${orderId}/status`);
  }
}
