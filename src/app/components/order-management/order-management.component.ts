import { Component, OnInit } from '@angular/core';
import { Order, OrderStatus } from '../../models/order.model';
import { OrderService } from '../../services/order.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-order-management',
  standalone: false,
  template: `
    <div class="order-management-container">
      <div class="header">
        <h2>Order Management</h2>
        <div class="header-actions">
          <button class="btn btn-primary" (click)="simulateHybrisOrder()">
            Simulate Hybris Order
          </button>
          <button class="btn btn-secondary" (click)="refreshOrders()">
            Refresh Orders
          </button>
        </div>
      </div>

      <div class="order-stats">
        <div class="stat-card">
          <h3>{{ orders.length }}</h3>
          <p>Total Orders</p>
        </div>
        <div class="stat-card">
          <h3>{{ getOrdersByStatus('processing').length }}</h3>
          <p>Processing</p>
        </div>
        <div class="stat-card">
          <h3>{{ getOrdersByStatus('confirmed').length }}</h3>
          <p>Confirmed</p>
        </div>
        <div class="stat-card">
          <h3>{{ getOrdersByStatus('shipped').length }}</h3>
          <p>Shipped</p>
        </div>
      </div>

      <div class="orders-list" *ngIf="orders.length > 0">
        <div class="order-card" *ngFor="let order of orders">
          <div class="order-header">
            <div class="order-info">
              <h4>Order #{{ order.orderId }}</h4>
              <p class="hybris-id">Hybris ID: {{ order.hybrisOrderId }}</p>
              <p class="buyer-cookie">Buyer: {{ order.buyerCookie }}</p>
            </div>
            <div class="order-status">
              <span class="status-badge" [ngClass]="'status-' + order.status">
                {{ order.status | uppercase }}
              </span>
            </div>
          </div>

          <div class="order-details">
            <div class="order-items">
              <h5>Items ({{ order.items.length }})</h5>
              <div class="item" *ngFor="let item of order.items">
                <span class="item-name">{{ item.name }}</span>
                <span class="item-sku">SKU: {{ item.sku }}</span>
                <span class="item-qty">Qty: {{ item.quantity }}</span>
                <span class="item-price"
                  >\${{ item.totalPrice | number : '1.2-2' }}</span
                >
              </div>
            </div>

            <div class="order-total">
              <strong
                >Total: \${{ order.totalAmount | number : '1.2-2' }}</strong
              >
            </div>

            <div class="order-actions">
              <button
                class="btn btn-sm btn-outline"
                (click)="viewOrderDetails(order)"
              >
                View Details
              </button>
              <button
                class="btn btn-sm btn-outline"
                (click)="getOrderConfirmation(order.id)"
              >
                Get cXML
              </button>
              <button
                class="btn btn-sm btn-danger"
                (click)="cancelOrder(order.id)"
                [disabled]="
                  order.status === 'cancelled' || order.status === 'shipped'
                "
              >
                Cancel
              </button>
            </div>
          </div>

          <div class="order-timeline">
            <p class="created">
              Created: {{ order.createdAt | date : 'short' }}
            </p>
            <p class="updated">
              Updated: {{ order.updatedAt | date : 'short' }}
            </p>
          </div>
        </div>
      </div>

      <div class="no-orders" *ngIf="orders.length === 0 && !loading">
        <h3>No Orders Found</h3>
        <p>Simulate a Hybris order to see the B2B workflow in action.</p>
      </div>

      <div class="loading" *ngIf="loading">Loading orders...</div>
    </div>
  `,
  styles: [
    `
      .order-management-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
      }

      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid #eee;
      }

      .header h2 {
        margin: 0;
        color: #2c3e50;
      }

      .header-actions {
        display: flex;
        gap: 1rem;
      }

      .order-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
        margin-bottom: 2rem;
      }

      .stat-card {
        background: white;
        padding: 1.5rem;
        border-radius: 8px;
        border: 1px solid #ddd;
        text-align: center;
      }

      .stat-card h3 {
        margin: 0 0 0.5rem 0;
        font-size: 2rem;
        color: #3498db;
      }

      .stat-card p {
        margin: 0;
        color: #666;
        font-weight: 500;
      }

      .orders-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .order-card {
        background: white;
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 1.5rem;
      }

      .order-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 1rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid #f5f5f5;
      }

      .order-info h4 {
        margin: 0 0 0.5rem 0;
        color: #2c3e50;
      }

      .order-info p {
        margin: 0.25rem 0;
        font-size: 0.9rem;
        color: #666;
      }

      .hybris-id {
        font-family: monospace;
        background: #f8f9fa;
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
      }

      .status-badge {
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;
      }

      .status-received {
        background: #e3f2fd;
        color: #1976d2;
      }
      .status-processing {
        background: #fff3e0;
        color: #f57c00;
      }
      .status-confirmed {
        background: #e8f5e8;
        color: #388e3c;
      }
      .status-shipped {
        background: #f3e5f5;
        color: #7b1fa2;
      }
      .status-delivered {
        background: #e0f2f1;
        color: #00695c;
      }
      .status-cancelled {
        background: #ffebee;
        color: #d32f2f;
      }
      .status-error {
        background: #fce4ec;
        color: #c2185b;
      }

      .order-details {
        margin-bottom: 1rem;
      }

      .order-items h5 {
        margin: 0 0 0.5rem 0;
        color: #2c3e50;
      }

      .item {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr 1fr;
        gap: 1rem;
        padding: 0.5rem 0;
        border-bottom: 1px solid #f5f5f5;
        align-items: center;
      }

      .item:last-child {
        border-bottom: none;
      }

      .item-name {
        font-weight: 500;
      }

      .item-sku {
        font-family: monospace;
        color: #666;
        font-size: 0.9rem;
      }

      .item-price {
        font-weight: 600;
        color: #27ae60;
        text-align: right;
      }

      .order-total {
        text-align: right;
        margin: 1rem 0;
        font-size: 1.1rem;
        color: #2c3e50;
      }

      .order-actions {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
      }

      .order-timeline {
        margin-top: 1rem;
        padding-top: 1rem;
        border-top: 1px solid #f5f5f5;
        display: flex;
        justify-content: space-between;
        font-size: 0.9rem;
        color: #666;
      }

      .order-timeline p {
        margin: 0;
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
        padding: 0.25rem 0.75rem;
        font-size: 0.9rem;
      }

      .btn-primary {
        background: #3498db;
        color: white;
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

      .btn-danger:hover:not(:disabled) {
        background: #c0392b;
      }

      .no-orders,
      .loading {
        text-align: center;
        padding: 3rem;
        color: #666;
      }

      .no-orders h3 {
        margin-bottom: 1rem;
        color: #2c3e50;
      }

      @media (max-width: 768px) {
        .order-management-container {
          padding: 1rem;
        }

        .header {
          flex-direction: column;
          gap: 1rem;
          align-items: stretch;
        }

        .header-actions {
          justify-content: center;
        }

        .order-header {
          flex-direction: column;
          gap: 1rem;
        }

        .item {
          grid-template-columns: 1fr;
          gap: 0.25rem;
        }

        .order-timeline {
          flex-direction: column;
          gap: 0.5rem;
        }
      }
    `,
  ],
})
export class OrderManagementComponent implements OnInit {
  orders: Order[] = [];
  loading = false;

  constructor(
    private orderService: OrderService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.loading = true;
    this.orderService.getAllOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.loading = false;
      },
      error: () => {
        this.snackBar.open('Failed to load orders', 'Close', {
          duration: 3000,
        });
        this.loading = false;
      },
    });
  }

  getOrdersByStatus(status: string): Order[] {
    return this.orders.filter((order) => order.status === status);
  }

  simulateHybrisOrder() {
    // Simulate what Hybris would send after a punchout completion
    const sampleOrder = {
      buyerCookie: `hybris_buyer_${Date.now()}`,
      items: [
        {
          sku: 'CHAIR-001',
          quantity: 1,
          unitPrice: 299.99,
        },
        {
          sku: 'MOUSE-001',
          quantity: 2,
          unitPrice: 45.99,
        },
      ],
      shippingAddress: {
        name: 'John Doe',
        street: '123 Business Ave',
        city: 'New York',
        state: 'NY',
        postalCode: '10001',
        country: 'US',
        email: 'john.doe@company.com',
        phone: '+1-555-0123',
      },
      paymentMethod: 'Corporate Card',
    };

    this.orderService.processOrder(sampleOrder).subscribe({
      next: (response) => {
        this.snackBar.open('Hybris order processed successfully!', 'Close', {
          duration: 3000,
        });
        this.loadOrders();
      },
      error: () => {
        this.snackBar.open('Failed to process order', 'Close', {
          duration: 3000,
        });
      },
    });
  }

  refreshOrders() {
    this.loadOrders();
  }

  viewOrderDetails(order: Order) {
    this.snackBar.open(`Viewing details for Order #${order.orderId}`, 'Close', {
      duration: 2000,
    });
    // In a real app, this would open a detailed modal or navigate to order details page
  }

  getOrderConfirmation(orderId: string) {
    this.orderService.getOrderConfirmation(orderId).subscribe({
      next: (response) => {
        // Simple but well-formatted display
        const newWindow = window.open(
          '',
          '_blank',
          'width=900,height=700,scrollbars=yes'
        );
        if (newWindow) {
          newWindow.document.write(`
            <!DOCTYPE html>
            <html>
              <head>
                <title>Order Confirmation - cXML</title>
                <style>
                  body { 
                    font-family: 'Courier New', monospace; 
                    margin: 20px; 
                    background: #f5f5f5; 
                  }
                  .container { 
                    background: white; 
                    padding: 20px; 
                    border-radius: 8px; 
                    max-width: 800px; 
                    margin: 0 auto;
                  }
                  h2 { 
                    color: #2c3e50; 
                    font-family: Arial, sans-serif; 
                    border-bottom: 2px solid #3498db;
                    padding-bottom: 10px;
                  }
                  pre { 
                    background: #f8f9fa; 
                    border: 1px solid #dee2e6; 
                    border-radius: 4px; 
                    padding: 15px; 
                    overflow: auto; 
                    white-space: pre-wrap; 
                    word-wrap: break-word; 
                    line-height: 1.4;
                    font-size: 13px;
                  }
                  .info {
                    background: #d4edda;
                    border: 1px solid #c3e6cb;
                    padding: 10px;
                    border-radius: 4px;
                    margin-bottom: 15px;
                    font-family: Arial, sans-serif;
                  }
                  .btn {
                    background: #007bff;
                    color: white;
                    padding: 8px 16px;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                    margin: 5px;
                  }
                </style>
              </head>
              <body>
                <div class="container">
                  <h2>📄 Order Confirmation - cXML Format</h2>
                  <div class="info">
                    <strong>Order ID:</strong> ${response.orderId}<br>
                    <strong>Format:</strong> cXML 1.2.014 (Industry Standard)<br>
                    <strong>Compatible with:</strong> SAP Ariba, Oracle Procurement, Coupa
                  </div>
                  <pre>${this.escapeHtml(response.cxml)}</pre>
                  <div style="text-align: center; margin-top: 20px;">
                    <button class="btn" onclick="window.print()">Print</button>
                    <button class="btn" onclick="window.close()" style="background: #6c757d;">Close</button>
                  </div>
                </div>
              </body>
            </html>
          `);
          newWindow.document.close();
        }
      },
      error: () => {
        this.snackBar.open('Failed to get order confirmation', 'Close', {
          duration: 3000,
        });
      },
    });
  }

  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  cancelOrder(orderId: string) {
    if (confirm('Are you sure you want to cancel this order?')) {
      this.orderService.cancelOrder(orderId, 'Cancelled by user').subscribe({
        next: () => {
          this.snackBar.open('Order cancelled successfully', 'Close', {
            duration: 2000,
          });
          this.loadOrders();
        },
        error: () => {
          this.snackBar.open('Failed to cancel order', 'Close', {
            duration: 3000,
          });
        },
      });
    }
  }
}
