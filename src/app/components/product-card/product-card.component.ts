import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: false,
  template: `
    <div class="product-card" [class.out-of-stock]="!product.inStock">
      <div class="product-image">
        <img [src]="product.imageUrl" [alt]="product.name" />
        <div class="stock-badge" *ngIf="!product.inStock">Out of Stock</div>
      </div>

      <div class="product-info">
        <h3 class="product-name">{{ product.name }}</h3>
        <p class="product-description">{{ product.description }}</p>
        <div class="product-meta">
          <span class="product-sku">SKU: {{ product.sku }}</span>
          <span class="product-category">{{ product.category }}</span>
        </div>
        <div class="product-price">
          \${{ product.price | number : '1.2-2' }}
        </div>

        <div class="product-actions">
          <div class="quantity-controls">
            <button
              class="btn btn-sm"
              (click)="decreaseQuantity()"
              [disabled]="quantity <= 1"
            >
              -
            </button>
            <input
              type="number"
              [(ngModel)]="quantity"
              min="1"
              max="99"
              class="quantity-input"
            />
            <button class="btn btn-sm" (click)="increaseQuantity()">+</button>
          </div>
          <button
            class="btn btn-primary add-to-cart-btn"
            (click)="addToCart()"
            [disabled]="!product.inStock"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .product-card {
        border: 1px solid #ddd;
        border-radius: 8px;
        overflow: hidden;
        background: white;
        transition: all 0.3s ease;
        height: 100%;
        display: flex;
        flex-direction: column;
      }

      .product-card:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transform: translateY(-2px);
      }

      .product-card.out-of-stock {
        opacity: 0.7;
      }

      .product-image {
        position: relative;
        height: 200px;
        overflow: hidden;
      }

      .product-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .stock-badge {
        position: absolute;
        top: 10px;
        right: 10px;
        background: #e74c3c;
        color: white;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 0.8rem;
        font-weight: 500;
      }

      .product-info {
        padding: 1rem;
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      .product-name {
        margin: 0 0 0.5rem 0;
        font-size: 1.1rem;
        font-weight: 600;
        color: #2c3e50;
      }

      .product-description {
        margin: 0 0 1rem 0;
        color: #666;
        font-size: 0.9rem;
        line-height: 1.4;
        flex: 1;
      }

      .product-meta {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.5rem;
        font-size: 0.8rem;
        color: #888;
      }

      .product-price {
        font-size: 1.25rem;
        font-weight: 700;
        color: #27ae60;
        margin-bottom: 1rem;
      }

      .product-actions {
        display: flex;
        gap: 0.5rem;
        align-items: center;
      }

      .quantity-controls {
        display: flex;
        align-items: center;
        gap: 0.25rem;
        border: 1px solid #ddd;
        border-radius: 4px;
        overflow: hidden;
      }

      .quantity-input {
        width: 40px;
        padding: 0.25rem;
        border: none;
        text-align: center;
        outline: none;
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
      }

      .btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .btn-sm {
        padding: 0.25rem 0.5rem;
        font-size: 0.8rem;
      }

      .btn-primary {
        background: #3498db;
        color: white;
        flex: 1;
      }

      .btn-primary:hover:not(:disabled) {
        background: #2980b9;
      }

      .add-to-cart-btn {
        min-width: 100px;
      }
    `,
  ],
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() addToCartEvent = new EventEmitter<{
    product: Product;
    quantity: number;
  }>();

  quantity = 1;

  addToCart() {
    if (this.product.inStock) {
      this.addToCartEvent.emit({
        product: this.product,
        quantity: this.quantity,
      });
    }
  }

  increaseQuantity() {
    if (this.quantity < 99) {
      this.quantity++;
    }
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }
}
