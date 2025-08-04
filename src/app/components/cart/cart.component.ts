import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Cart, CartItem } from '../../models/cart.model';
import { CartService } from '../../services/cart.service';
import { PunchoutService } from '../../services/punchout.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-cart',
  standalone: false,
  template: `
    <div class="cart-container">
      <div class="cart-header">
        <h2>Shopping Cart</h2>
        <button class="btn btn-outline" (click)="continueShopping()">
          Continue Shopping
        </button>
      </div>

      <div class="cart-content" *ngIf="cart">
        <div class="cart-items" *ngIf="cart.items.length > 0">
          <div class="cart-item" *ngFor="let item of cart.items">
            <div class="item-info">
              <h4>{{ item.name }}</h4>
              <p class="item-sku">SKU: {{ item.sku }}</p>
              <p class="item-price">
                Unit Price: \${{ item.price | number : '1.2-2' }}
              </p>
            </div>

            <div class="item-controls">
              <div class="quantity-controls">
                <button
                  class="btn btn-sm"
                  (click)="updateQuantity(item, item.quantity - 1)"
                  [disabled]="item.quantity <= 1"
                >
                  -
                </button>
                <span class="quantity">{{ item.quantity }}</span>
                <button
                  class="btn btn-sm"
                  (click)="updateQuantity(item, item.quantity + 1)"
                >
                  +
                </button>
              </div>

              <div class="item-total">
                \${{ item.price * item.quantity | number : '1.2-2' }}
              </div>

              <button class="btn btn-danger btn-sm" (click)="removeItem(item)">
                Remove
              </button>
            </div>
          </div>
        </div>

        <div class="cart-empty" *ngIf="cart.items.length === 0">
          <h3>Your cart is empty</h3>
          <p>Add some products to get started.</p>
          <button class="btn btn-primary" (click)="continueShopping()">
            Browse Products
          </button>
        </div>

        <div class="cart-summary" *ngIf="cart.items.length > 0">
          <div class="summary-row">
            <span>Subtotal ({{ cart.items.length }} items):</span>
            <span class="amount"
              >\${{ cart.totalAmount | number : '1.2-2' }}</span
            >
          </div>

          <div class="cart-actions">
            <button class="btn btn-secondary" (click)="clearCart()">
              Clear Cart
            </button>
            <button class="btn btn-primary" (click)="checkout()">
              {{
                isPunchoutMode ? 'Return to Procurement' : 'Proceed to Checkout'
              }}
            </button>
          </div>
        </div>
      </div>

      <div class="loading" *ngIf="!cart">Loading cart...</div>
    </div>
  `,
  styles: [
    `
      .cart-container {
        max-width: 800px;
        margin: 0 auto;
      }

      .cart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid #eee;
      }

      .cart-header h2 {
        margin: 0;
        color: #2c3e50;
      }

      .cart-items {
        margin-bottom: 2rem;
      }

      .cart-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem;
        border: 1px solid #ddd;
        border-radius: 8px;
        margin-bottom: 1rem;
        background: white;
      }

      .item-info {
        flex: 1;
      }

      .item-info h4 {
        margin: 0 0 0.5rem 0;
        color: #2c3e50;
      }

      .item-sku,
      .item-price {
        margin: 0.25rem 0;
        color: #666;
        font-size: 0.9rem;
      }

      .item-controls {
        display: flex;
        align-items: center;
        gap: 1rem;
      }

      .quantity-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        border: 1px solid #ddd;
        border-radius: 4px;
        padding: 0.25rem;
      }

      .quantity {
        min-width: 30px;
        text-align: center;
        font-weight: 500;
      }

      .item-total {
        font-weight: 600;
        font-size: 1.1rem;
        color: #27ae60;
        min-width: 80px;
        text-align: right;
      }

      .cart-empty {
        text-align: center;
        padding: 3rem;
        color: #666;
      }

      .cart-empty h3 {
        margin-bottom: 1rem;
        color: #2c3e50;
      }

      .cart-summary {
        background: #f8f9fa;
        padding: 1.5rem;
        border-radius: 8px;
        border: 1px solid #ddd;
      }

      .summary-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 1.2rem;
        font-weight: 600;
        margin-bottom: 1.5rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid #ddd;
      }

      .amount {
        color: #27ae60;
      }

      .cart-actions {
        display: flex;
        gap: 1rem;
      }

      .btn {
        padding: 0.75rem 1.5rem;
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
        font-size: 0.9rem;
      }

      .btn-primary {
        background: #3498db;
        color: white;
        flex: 1;
      }

      .btn-primary:hover:not(:disabled) {
        background: #2980b9;
      }

      .btn-secondary {
        background: #95a5a6;
        color: white;
      }

      .btn-secondary:hover {
        background: #7f8c8d;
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

      .btn-danger {
        background: #e74c3c;
        color: white;
      }

      .btn-danger:hover {
        background: #c0392b;
      }

      .loading {
        text-align: center;
        padding: 2rem;
        color: #666;
      }

      @media (max-width: 768px) {
        .cart-item {
          flex-direction: column;
          align-items: stretch;
          gap: 1rem;
        }

        .item-controls {
          justify-content: space-between;
        }

        .cart-actions {
          flex-direction: column;
        }

        .cart-header {
          flex-direction: column;
          gap: 1rem;
          align-items: stretch;
        }
      }
    `,
  ],
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  isPunchoutMode = false;
  sessionId: string | null = null;

  constructor(
    private cartService: CartService,
    private punchoutService: PunchoutService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.sessionId = params['sessionId'];
      this.isPunchoutMode = !!this.sessionId;
    });

    this.cartService.cart$.subscribe((cart) => {
      this.cart = cart;
    });
  }

  updateQuantity(item: CartItem, newQuantity: number) {
    if (this.cart && newQuantity > 0) {
      this.cartService
        .updateCartItem(this.cart.id, item.productId, newQuantity)
        .subscribe({
          next: () => {
            this.snackBar.open('Quantity updated', 'Close', { duration: 2000 });
          },
          error: () => {
            this.snackBar.open('Failed to update quantity', 'Close', {
              duration: 3000,
            });
          },
        });
    }
  }

  removeItem(item: CartItem) {
    if (this.cart) {
      this.cartService.removeFromCart(this.cart.id, item.productId).subscribe({
        next: () => {
          this.snackBar.open(`${item.name} removed from cart`, 'Close', {
            duration: 2000,
          });
        },
        error: () => {
          this.snackBar.open('Failed to remove item', 'Close', {
            duration: 3000,
          });
        },
      });
    }
  }

  clearCart() {
    if (this.cart) {
      this.cartService.clearCart(this.cart.id).subscribe({
        next: () => {
          this.snackBar.open('Cart cleared', 'Close', { duration: 2000 });
        },
        error: () => {
          this.snackBar.open('Failed to clear cart', 'Close', {
            duration: 3000,
          });
        },
      });
    }
  }

  continueShopping() {
    this.router.navigate(['/catalog'], {
      queryParams: this.sessionId ? { sessionId: this.sessionId } : {},
    });
  }

  checkout() {
    if (this.isPunchoutMode && this.cart && this.sessionId) {
      // For punchout mode, redirect to backend completion endpoint
      this.punchoutService.getPunchoutSession(this.sessionId).subscribe({
        next: (session) => {
          // Redirect directly to the backend endpoint that handles form submission and order creation
          window.location.href = `http://localhost:3000/punchout/complete-redirect?cartId=${
            this.cart!.id
          }&buyerCookie=${session.buyerCookie}`;
        },
        error: () => {
          this.snackBar.open('Failed to complete punchout', 'Close', {
            duration: 3000,
          });
        },
      });
    } else {
      this.snackBar.open(
        'Checkout functionality not implemented in POC',
        'Close',
        { duration: 3000 }
      );
    }
  }
}
