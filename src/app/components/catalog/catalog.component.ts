import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { Cart } from '../../models/cart.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { PunchoutService } from '../../services/punchout.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-catalog',
  standalone: false,
  template: `
    <div class="catalog-container">
      <div class="main-content">
        <div class="catalog-header">
          <h2>Product Catalog</h2>
          <div class="catalog-filters">
            <div class="search-container">
              <div class="custom-input-group">
                <input
                  type="text"
                  class="custom-input"
                  [(ngModel)]="searchQuery"
                  (ngModelChange)="onSearch()"
                  placeholder="Search products..."
                  id="search-input"
                />
                <label for="search-input" class="custom-label"
                  >Search products</label
                >
                <div class="input-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="21 21l-4.35-4.35"></path>
                  </svg>
                </div>
              </div>
            </div>

            <div class="filter-container">
              <div class="custom-select-group">
                <select
                  class="custom-select"
                  [(ngModel)]="selectedCategory"
                  (ngModelChange)="onCategoryChange()"
                  id="category-select"
                >
                  <option value="">All Categories</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Accessories">Accessories</option>
                </select>
                <label for="category-select" class="custom-label"
                  >Category</label
                >
                <div class="select-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="6,9 12,15 18,9"></polyline>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="loading-container" *ngIf="loading">
          <div class="loading-spinner">
            <div class="material-spinner">
              <svg class="circular" viewBox="25 25 50 50">
                <circle
                  class="path"
                  cx="50"
                  cy="50"
                  r="20"
                  fill="none"
                  stroke="#1976d2"
                  stroke-width="2"
                  stroke-miterlimit="10"
                />
              </svg>
            </div>
            <p>Loading products...</p>
          </div>
        </div>

        <app-product-list
          [products]="products"
          (addToCart)="onAddToCart($event)"
          *ngIf="!loading"
          class="product-list-container"
        ></app-product-list>

        <div class="no-products" *ngIf="!loading && products.length === 0">
          <div class="no-products-icon">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="21 21l-4.35-4.35"></path>
              <line x1="11" y1="8" x2="11" y2="12"></line>
              <line x1="11" y1="16" x2="11.01" y2="16"></line>
            </svg>
          </div>
          <p>No products found</p>
          <small>Try adjusting your search or filters</small>
        </div>
      </div>

      <aside class="sidebar">
        <div class="sidebar-content">
          <app-cart-summary
            [cart]="currentCart"
            [isPunchout]="isPunchoutMode"
            (viewCart)="viewCart()"
            (checkout)="onCheckout()"
          ></app-cart-summary>
        </div>
      </aside>
    </div>
  `,
  styles: [
    `
      /* 
      Modern Custom Form Components - No Material Dependencies Required!
      
      Required Angular Modules:
      - FormsModule (for ngModel)
      - CommonModule (for *ngIf, *ngFor)
      
      Features:
      ✅ Beautiful floating labels
      ✅ Modern focus states and animations  
      ✅ Consistent styling across all browsers
      ✅ Responsive design
      ✅ Accessibility support
      ✅ No external dependencies
      */

      /* Material Design Color Palette */
      :root {
        --md-primary: #1976d2;
        --md-primary-variant: #1565c0;
        --md-secondary: #03dac6;
        --md-surface: #ffffff;
        --md-background: #fafafa;
        --md-on-surface: #000000;
        --md-on-background: #000000;
      }

      .catalog-container {
        display: grid;
        grid-template-columns: 1fr 320px;
        gap: 2rem; /* Material 8dp grid */
        min-height: 100vh;
        background: var(--md-background);
        padding: 2rem;
        font-family: 'Roboto', 'Helvetica Neue', sans-serif; /* Material typography */
      }

      .main-content {
        background: white;
        border-radius: 12px;
        padding: 2rem;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        backdrop-filter: blur(10px);
      }

      .catalog-header {
        margin-bottom: 2.5rem;
        padding-bottom: 1.5rem;
        border-bottom: 2px solid #e9ecef;
      }

      .catalog-header h2 {
        margin: 0 0 1.5rem 0;
        color: #2c3e50;
        font-size: 2rem;
        font-weight: 600;
        letter-spacing: -0.5px;
      }

      .catalog-filters {
        display: flex;
        gap: 1.5rem;
        flex-wrap: wrap;
        align-items: flex-end;
      }

      .search-container,
      .filter-container {
        flex: 1;
        min-width: 280px;
      }

      /* Modern Custom Input Styling */
      .custom-input-group,
      .custom-select-group {
        position: relative;
        margin-bottom: 1rem;
      }

      .custom-input,
      .custom-select {
        width: 100%;
        padding: 16px 48px 16px 16px;
        font-size: 16px;
        font-weight: 400;
        line-height: 1.5;
        color: #212529;
        background-color: #ffffff;
        border: 2px solid #e9ecef;
        border-radius: 8px;
        outline: none;
        transition: all 0.2s ease-in-out;
        font-family: inherit;
      }

      .custom-input:focus,
      .custom-select:focus {
        border-color: #1976d2;
        box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.1);
        background-color: #ffffff;
      }

      .custom-input:hover,
      .custom-select:hover {
        border-color: #adb5bd;
      }

      .custom-input::placeholder {
        color: transparent;
      }

      .custom-select {
        appearance: none;
        cursor: pointer;
        padding-right: 48px;
      }

      /* Floating Labels */
      .custom-label {
        position: absolute;
        left: 16px;
        top: 16px;
        font-size: 16px;
        color: #6c757d;
        pointer-events: none;
        transition: all 0.2s ease-in-out;
        background-color: transparent;
        padding: 0 4px;
        z-index: 1;
      }

      .custom-input:focus + .custom-label,
      .custom-input:not(:placeholder-shown) + .custom-label,
      .custom-select:focus + .custom-label,
      .custom-select:not([value='']) + .custom-label {
        top: -8px;
        left: 12px;
        font-size: 12px;
        color: #1976d2;
        background-color: #ffffff;
        font-weight: 500;
      }

      .custom-select:not([value='']) + .custom-label {
        top: -8px;
        left: 12px;
        font-size: 12px;
        color: #1976d2;
        background-color: #ffffff;
        font-weight: 500;
      }

      /* Icons */
      .input-icon,
      .select-icon {
        position: absolute;
        right: 16px;
        top: 50%;
        transform: translateY(-50%);
        color: #6c757d;
        pointer-events: none;
        transition: color 0.2s ease-in-out;
      }

      .custom-input:focus ~ .input-icon,
      .custom-select:focus ~ .select-icon {
        color: #1976d2;
      }

      /* Custom Select Dropdown Styling */
      .custom-select option {
        padding: 12px;
        background-color: #ffffff;
        color: #212529;
        border: none;
      }

      .custom-select option:hover,
      .custom-select option:focus {
        background-color: rgba(25, 118, 210, 0.04);
      }

      .custom-select option:checked {
        background-color: rgba(25, 118, 210, 0.12);
        color: #1976d2;
      }

      /* Loading container */
      .loading-container {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 4rem 2rem;
        background: #f8f9fa;
        border-radius: 12px;
        margin: 2rem 0;
      }

      .loading-spinner {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }

      .loading-spinner p {
        color: #6b7280;
        font-weight: 500;
        margin: 0;
      }

      /* Material Design CSS Spinner */
      .material-spinner {
        width: 40px;
        height: 40px;
      }

      .circular {
        animation: rotate 2s linear infinite;
        width: 40px;
        height: 40px;
      }

      .path {
        stroke-dasharray: 90, 150;
        stroke-dashoffset: 0;
        stroke-linecap: round;
        animation: dash 1.5s ease-in-out infinite;
      }

      @keyframes rotate {
        100% {
          transform: rotate(360deg);
        }
      }

      @keyframes dash {
        0% {
          stroke-dasharray: 1, 150;
          stroke-dashoffset: 0;
        }
        50% {
          stroke-dasharray: 90, 150;
          stroke-dashoffset: -35;
        }
        100% {
          stroke-dasharray: 90, 150;
          stroke-dashoffset: -124;
        }
      }

      /* Material Design elevation and colors */
      .catalog-container {
        background: #fafafa; /* Material background */
      }

      .main-content {
        background: white;
        border-radius: 8px; /* Material standard radius */
        padding: 2rem;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1), 0 8px 16px rgba(0, 0, 0, 0.1); /* Material elevation-4 */
      }

      .sidebar-content {
        background: white;
        border-radius: 8px;
        padding: 1.5rem;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1), 0 8px 16px rgba(0, 0, 0, 0.1); /* Material elevation-4 */
      }

      /* No products state */
      .no-products {
        text-align: center;
        padding: 4rem 2rem;
        color: #6b7280;
        background: #f8f9fa;
        border-radius: 12px;
        margin: 2rem 0;
      }

      .no-products mat-icon {
        font-size: 3rem;
        width: 3rem;
        height: 3rem;
        color: #d1d5db;
        margin-bottom: 1rem;
      }

      .no-products p {
        font-size: 1.25rem;
        font-weight: 600;
        margin: 0.5rem 0;
        color: #374151;
      }

      .no-products small {
        color: #9ca3af;
        font-size: 0.875rem;
      }

      /* Sidebar styling */
      .sidebar {
        position: sticky;
        top: 2rem;
        height: fit-content;
      }

      .sidebar-content {
        background: white;
        border-radius: 12px;
        padding: 1.5rem;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        backdrop-filter: blur(10px);
      }

      /* Product list container */
      .product-list-container {
        margin: 2rem 0;
      }

      /* Responsive design */
      @media (max-width: 1024px) {
        .catalog-container {
          grid-template-columns: 1fr;
          gap: 2rem;
          padding: 1.5rem;
        }

        .sidebar {
          order: -1;
          position: static;
        }
      }

      @media (max-width: 768px) {
        .catalog-container {
          padding: 1rem;
        }

        .main-content {
          padding: 1.5rem;
        }

        .catalog-filters {
          flex-direction: column;
          gap: 1rem;
        }

        .search-container,
        .filter-container {
          min-width: auto;
        }

        .catalog-header h2 {
          font-size: 1.5rem;
        }
      }

      @media (max-width: 480px) {
        .catalog-container {
          padding: 0.5rem;
        }

        .main-content {
          padding: 1rem;
        }

        .sidebar-content {
          padding: 1rem;
        }
      }

      /* Material Motion - subtle animations */
      .main-content,
      .sidebar-content {
        animation: fadeIn 0.3s ease-out;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      /* Responsive form fields */
      @media (max-width: 768px) {
        .custom-input,
        .custom-select {
          padding: 14px 44px 14px 14px;
          font-size: 16px; /* Prevents zoom on iOS */
        }

        .custom-label {
          left: 14px;
          top: 14px;
        }

        .custom-input:focus + .custom-label,
        .custom-input:not(:placeholder-shown) + .custom-label,
        .custom-select:focus + .custom-label,
        .custom-select:not([value='']) + .custom-label {
          left: 10px;
        }

        .input-icon,
        .select-icon {
          right: 14px;
        }
      }
    `,
  ],
})
export class CatalogComponent implements OnInit {
  products: Product[] = [];
  currentCart: Cart | null = null;
  searchQuery = '';
  selectedCategory = '';
  loading = false;
  isPunchoutMode = false;
  sessionId: string | null = null;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private punchoutService: PunchoutService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    // Check for punchout session
    this.route.queryParams.subscribe((params) => {
      this.sessionId = params['sessionId'];
      this.isPunchoutMode = !!this.sessionId;

      if (this.sessionId) {
        this.punchoutService.setSessionId(this.sessionId);
        this.initializePunchoutCart();
      } else {
        this.initializeCart();
      }
    });

    // Subscribe to cart changes
    this.cartService.cart$.subscribe((cart) => {
      this.currentCart = cart;
    });

    this.loadProducts();
  }

  initializeCart() {
    // Create a new cart for regular shopping
    this.cartService.createCart().subscribe();
  }

  initializePunchoutCart() {
    if (this.sessionId) {
      // Get punchout session and create cart
      this.punchoutService.getPunchoutSession(this.sessionId).subscribe({
        next: (session) => {
          this.cartService.getCart(session.cartId).subscribe();
        },
        error: () => {
          this.snackBar.open('Invalid punchout session', 'Close', {
            duration: 3000,
          });
          this.router.navigate(['/catalog']);
        },
      });
    }
  }

  loadProducts() {
    this.loading = true;
    this.productService
      .getProducts(this.selectedCategory, this.searchQuery)
      .subscribe({
        next: (products) => {
          this.products = products;
          this.loading = false;
        },
        error: () => {
          this.snackBar.open('Failed to load products', 'Close', {
            duration: 3000,
          });
          this.loading = false;
        },
      });
  }

  onSearch() {
    this.loadProducts();
  }

  onCategoryChange() {
    this.loadProducts();
  }

  onAddToCart(event: { product: Product; quantity: number }) {
    if (this.currentCart) {
      this.cartService
        .addToCart(this.currentCart.id, event.product.id, event.quantity)
        .subscribe({
          next: () => {
            this.snackBar.open(`${event.product.name} added to cart`, 'Close', {
              duration: 2000,
            });
          },
          error: () => {
            this.snackBar.open('Failed to add item to cart', 'Close', {
              duration: 3000,
            });
          },
        });
    }
  }

  viewCart() {
    this.router.navigate(['/cart'], {
      queryParams: this.sessionId ? { sessionId: this.sessionId } : {},
    });
  }

  onCheckout() {
    if (this.isPunchoutMode && this.currentCart && this.sessionId) {
      // Complete punchout flow - the backend will auto-create order
      this.punchoutService.getPunchoutSession(this.sessionId).subscribe({
        next: (session) => {
          // Redirect directly to the backend endpoint that handles everything
          window.location.href = `http://localhost:3000/punchout/complete-redirect?cartId=${
            this.currentCart!.id
          }&buyerCookie=${session.buyerCookie}`;
        },
        error: () => {
          this.snackBar.open('Failed to complete punchout', 'Close', {
            duration: 3000,
          });
        },
      });
    } else {
      // Regular checkout
      this.snackBar.open(
        'Checkout functionality not implemented in POC',
        'Close',
        { duration: 3000 }
      );
    }
  }
}
