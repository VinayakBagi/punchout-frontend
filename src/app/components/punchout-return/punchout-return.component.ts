import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-punchout-return',
  standalone: false,
  template: `
    <div class="return-container">
      <div class="return-content">
        <h2>🎉 Punchout Complete</h2>

        <div class="success-message">
          <p>
            <strong
              >✅ Your selection has been successfully returned to the
              procurement system.</strong
            >
          </p>
          <p *ngIf="orderCreated">
            <strong
              >✅ Order #{{ orderId }} has been automatically created.</strong
            >
          </p>
          <p>
            This page simulates the buyer's procurement system receiving the
            cart data.
          </p>
        </div>

        <div class="workflow-status">
          <h3>B2B Workflow Status:</h3>
          <div class="status-steps">
            <div class="step completed">
              <span class="step-number">1</span>
              <span class="step-text">Punchout Session</span>
            </div>
            <div class="step completed">
              <span class="step-number">2</span>
              <span class="step-text">Cart to cXML</span>
            </div>
            <div class="step" [class.completed]="orderCreated">
              <span class="step-number">3</span>
              <span class="step-text">Order Created</span>
            </div>
            <div class="step" [class.completed]="orderCreated">
              <span class="step-number">4</span>
              <span class="step-text">Processing</span>
            </div>
          </div>
        </div>

        <div class="return-data" *ngIf="cxmlData">
          <h3>Received Data (cXML):</h3>
          <pre>{{ cxmlData }}</pre>
        </div>

        <div class="actions">
          <button
            class="btn btn-primary"
            *ngIf="orderCreated"
            (click)="viewOrders()"
          >
            View Order #{{ orderId }}
          </button>
          <button class="btn btn-secondary" (click)="startNewSession()">
            Start New Punchout Session
          </button>
        </div>

        <div class="info-box" *ngIf="orderCreated">
          <h4>🔗 Connected Workflow Demonstrated:</h4>
          <ul>
            <li>✅ Punchout catalog shopping</li>
            <li>✅ cXML generation and transmission</li>
            <li>✅ Automatic order creation from cart</li>
            <li>✅ Order processing workflow</li>
          </ul>
          <p>
            <em>This simulates the complete B2B procurement integration!</em>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .return-container {
        max-width: 900px;
        margin: 2rem auto;
        padding: 2rem;
      }

      .return-content {
        background: white;
        padding: 2rem;
        border-radius: 8px;
        border: 1px solid #ddd;
      }

      .return-content h2 {
        color: #27ae60;
        margin-bottom: 1rem;
      }

      .success-message {
        background: #d4edda;
        border: 1px solid #c3e6cb;
        color: #155724;
        padding: 1rem;
        border-radius: 4px;
        margin-bottom: 2rem;
      }

      .workflow-status {
        margin-bottom: 2rem;
        padding: 1rem;
        background: #f8f9fa;
        border-radius: 4px;
      }

      .status-steps {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 1rem;
      }

      .step {
        display: flex;
        flex-direction: column;
        align-items: center;
        opacity: 0.5;
        transition: opacity 0.3s;
      }

      .step.completed {
        opacity: 1;
      }

      .step-number {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: #6c757d;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        margin-bottom: 0.5rem;
      }

      .step.completed .step-number {
        background: #28a745;
      }

      .step-text {
        font-size: 0.9rem;
        text-align: center;
        font-weight: 500;
      }

      .return-data {
        margin-bottom: 2rem;
      }

      .return-data h3 {
        margin-bottom: 1rem;
        color: #2c3e50;
      }

      pre {
        background: #f8f9fa;
        border: 1px solid #e9ecef;
        border-radius: 4px;
        padding: 1rem;
        overflow-x: auto;
        white-space: pre-wrap;
        word-wrap: break-word;
        max-height: 300px;
        overflow-y: auto;
        font-size: 0.9rem;
      }

      .actions {
        text-align: center;
        margin-bottom: 2rem;
      }

      .info-box {
        background: #e3f2fd;
        border: 1px solid #bbdefb;
        padding: 1rem;
        border-radius: 4px;
        color: #1565c0;
      }

      .info-box h4 {
        margin-top: 0;
        color: #1565c0;
      }

      .info-box ul {
        margin: 1rem 0;
      }

      .info-box li {
        margin: 0.5rem 0;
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
        margin: 0 0.5rem;
      }

      .btn-primary {
        background: #3498db;
        color: white;
      }

      .btn-primary:hover {
        background: #2980b9;
      }

      .btn-secondary {
        background: #6c757d;
        color: white;
      }

      .btn-secondary:hover {
        background: #5a6268;
      }

      @media (max-width: 768px) {
        .return-container {
          padding: 1rem;
        }

        .status-steps {
          flex-direction: column;
          gap: 1rem;
        }

        .step {
          flex-direction: row;
          gap: 0.5rem;
        }

        .step-number {
          margin-bottom: 0;
        }
      }
    `,
  ],
})
export class PunchoutReturnComponent implements OnInit {
  cxmlData: string | null = null;
  orderId: string | null = null;
  orderCreated = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      console.log('Received params:', params);

      if (params['cxml-urlencoded']) {
        this.cxmlData = decodeURIComponent(params['cxml-urlencoded']);
      }

      if (params['orderId']) {
        this.orderId = params['orderId'];
      }

      if (params['orderCreated'] === 'true') {
        this.orderCreated = true;
        this.snackBar
          .open(
            `🎉 Connected workflow complete! Order ${this.orderId} created from punchout cart.`,
            'View Orders',
            { duration: 8000 }
          )
          .onAction()
          .subscribe(() => {
            this.viewOrders();
          });
      }
    });
  }

  startNewSession() {
    this.router.navigate(['/']);
  }

  viewOrders() {
    this.router.navigate(['/orders']);
  }
}
