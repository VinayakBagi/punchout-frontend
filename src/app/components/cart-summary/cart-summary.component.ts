import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Cart } from '../../models/cart.model';

@Component({
  selector: 'app-cart-summary',
  standalone: false,
  template: `
    <div class="cart-summary" *ngIf="cart">
      <div class="cart-header">
        <h3>Shopping Cart ({{ cart.items.length }} items)</h3>
        <button class="btn btn-outline" (click)="viewCart.emit()">
          View Cart
        </button>
      </div>

      <div class="cart-items" *ngIf="cart.items.length > 0">
        <div class="cart-item" *ngFor="let item of cart.items.slice(0, 3)">
          <span class="item-name">{{ item.name }}</span>
          <span class="item-quantity">x{{ item.quantity }}</span>
          <span class="item-price"
            >\${{ item.price * item.quantity | number : '1.2-2' }}</span
          >
        </div>
        <div *ngIf="cart.items.length > 3" class="more-items">
          +{{ cart.items.length - 3 }} more items
        </div>
      </div>

      <div class="cart-empty" *ngIf="cart.items.length === 0">
        <p>Your cart is empty</p>
      </div>

      <div class="cart-total" *ngIf="cart.items.length > 0">
        <strong>Total: \${{ cart.totalAmount | number : '1.2-2' }}</strong>
      </div>

      <div class="cart-actions" *ngIf="cart.items.length > 0">
        <button class="btn btn-primary" (click)="checkout.emit()">
          {{ isPunchout ? 'Return to Procurement' : 'Checkout' }}
        </button>
      </div>
    </div>
  `,
  styles: [
    `
      .cart-summary {
        background: white;
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 1rem;
        margin-bottom: 1rem;
      }

      .cart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1rem;
        padding-bottom: 0.5rem;
        border-bottom: 1px solid #eee;
      }

      .cart-header h3 {
        margin: 0;
        font-size: 1.1rem;
        color: #2c3e50;
      }

      .cart-items {
        margin-bottom: 1rem;
      }

      .cart-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.5rem 0;
        border-bottom: 1px solid #f5f5f5;
      }

      .cart-item:last-child {
        border-bottom: none;
      }

      .item-name {
        flex: 1;
        font-weight: 500;
      }

      .item-quantity {
        color: #666;
        margin: 0 0.5rem;
      }

      .item-price {
        font-weight: 600;
        color: #27ae60;
      }

      .more-items {
        text-align: center;
        color: #666;
        font-style: italic;
        padding: 0.5rem 0;
      }

      .cart-empty {
        text-align: center;
        color: #666;
        padding: 1rem 0;
      }

      .cart-total {
        text-align: right;
        font-size: 1.1rem;
        padding: 0.5rem 0;
        border-top: 1px solid #eee;
        margin-bottom: 1rem;
      }

      .cart-actions {
        display: flex;
        gap: 0.5rem;
      }

      .btn {
        padding: 0.5rem 1rem;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-weight: 500;
        transition: all 0.2s;
        text-decoration: none;
        display: inline-block;
        flex: 1;
      }

      .btn-primary {
        background: #3498db;
        color: white;
      }

      .btn-primary:hover {
        background: #2980b9;
      }

      .btn-outline {
        background: transparent;
        color: #3498db;
        border: 1px solid #3498db;
      }

      .btn-outline:hover {
        background: #3498db;
        color: white;
      }
    `,
  ],
})
export class CartSummaryComponent {
  @Input() cart: Cart | null = null;
  @Input() isPunchout = false;
  @Output() viewCart = new EventEmitter<void>();
  @Output() checkout = new EventEmitter<void>();
}
