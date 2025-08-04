import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: false,
  template: `
    <div class="product-list">
      <app-product-card
        *ngFor="let product of products"
        [product]="product"
        (addToCartEvent)="onAddToCart($event)"
      ></app-product-card>
    </div>
  `,
  styles: [
    `
      .product-list {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 1.5rem;
        margin-top: 1rem;
      }
    `,
  ],
})
export class ProductListComponent {
  @Input() products: Product[] = [];
  @Output() addToCart = new EventEmitter<{
    product: Product;
    quantity: number;
  }>();

  onAddToCart(event: { product: Product; quantity: number }) {
    this.addToCart.emit(event);
  }
}
