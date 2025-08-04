import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Cart, CartItem } from '../models/cart.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiUrl = `${environment.apiUrl}/cart`;
  private cartSubject = new BehaviorSubject<Cart | null>(null);
  public cart$ = this.cartSubject.asObservable();

  constructor(private http: HttpClient) {}

  createCart(): Observable<Cart> {
    return this.http
      .post<Cart>(this.apiUrl, {})
      .pipe(tap((cart) => this.cartSubject.next(cart)));
  }

  getCart(cartId: string): Observable<Cart> {
    return this.http
      .get<Cart>(`${this.apiUrl}/${cartId}`)
      .pipe(tap((cart) => this.cartSubject.next(cart)));
  }

  addToCart(
    cartId: string,
    productId: string,
    quantity: number
  ): Observable<Cart> {
    return this.http
      .post<Cart>(`${this.apiUrl}/${cartId}/items`, {
        productId,
        quantity,
      })
      .pipe(tap((cart) => this.cartSubject.next(cart)));
  }

  updateCartItem(
    cartId: string,
    productId: string,
    quantity: number
  ): Observable<Cart> {
    return this.http
      .put<Cart>(`${this.apiUrl}/${cartId}/items/${productId}`, {
        quantity,
      })
      .pipe(tap((cart) => this.cartSubject.next(cart)));
  }

  removeFromCart(cartId: string, productId: string): Observable<Cart> {
    return this.http
      .delete<Cart>(`${this.apiUrl}/${cartId}/items/${productId}`)
      .pipe(tap((cart) => this.cartSubject.next(cart)));
  }

  clearCart(cartId: string): Observable<Cart> {
    return this.http
      .delete<Cart>(`${this.apiUrl}/${cartId}`)
      .pipe(tap((cart) => this.cartSubject.next(cart)));
  }

  getCurrentCart(): Cart | null {
    return this.cartSubject.value;
  }
}
