import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PunchoutService } from './services/punchout.service';

@Component({
  selector: 'app-root',
  standalone: false,
  template: `
    <div class="app-container">
      <header class="header">
        <div class="header-content">
          <h1 class="logo" (click)="goToHomePage()">
            {{ isPunchoutMode ? 'Supplier Catalog' : 'E-Commerce Store' }}
          </h1>
          <div class="header-actions" *ngIf="!isPunchoutMode">
            <button class="btn btn-outline" routerLink="/orders">
              Order Management
            </button>
            <button class="btn btn-secondary" (click)="startPunchoutDemo()">
              Demo Punchout
            </button>
          </div>
          <div class="header-actions" *ngIf="isPunchoutMode">
            <span class="punchout-indicator">Punchout Session Active</span>
          </div>
        </div>
      </header>

      <main class="main-content">
        <router-outlet></router-outlet>
      </main>

      <footer class="footer" *ngIf="!isPunchoutMode">
        <p>&copy; 2025 E-Commerce Punchout POC</p>
      </footer>
    </div>
  `,
  styles: [
    `
      .app-container {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
      }

      .header {
        background: #2c3e50;
        color: white;
        padding: 1rem 0;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }

      .header-content {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 1rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .logo {
        margin: 0;
        font-size: 1.5rem;
        font-weight: 600;
      }

      .header-actions {
        display: flex;
        align-items: center;
        gap: 1rem;
      }

      .punchout-indicator {
        background: #e74c3c;
        padding: 0.5rem 1rem;
        border-radius: 4px;
        font-size: 0.9rem;
        font-weight: 500;
      }

      .btn {
        padding: 0.5rem 1rem;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-weight: 500;
        text-decoration: none;
        display: inline-block;
        transition: all 0.2s;
      }

      .btn-secondary {
        background: #34495e;
        color: white;
      }

      .btn-secondary:hover {
        background: #2c3e50;
      }

      .btn-outline {
        background: transparent;
        color: white;
        border: 1px solid white;
      }

      .btn-outline:hover {
        background: white;
        color: #2c3e50;
      }

      .main-content {
        flex: 1;
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem 1rem;
        width: 100%;
      }

      .footer {
        background: #34495e;
        color: white;
        text-align: center;
        padding: 1rem;
      }
    `,
  ],
})
export class AppComponent implements OnInit {
  isPunchoutMode = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private punchoutService: PunchoutService
  ) {}

  ngOnInit() {
    // Check if we're in punchout mode
    this.route.queryParams.subscribe((params) => {
      this.isPunchoutMode = !!params['sessionId'];
      if (params['sessionId']) {
        this.punchoutService.setSessionId(params['sessionId']);
      }
    });
  }

  goToHomePage() {
    this.router.navigate(['/']);
  }

  startPunchoutDemo() {
    // Simulate punchout setup
    const setupData = {
      buyerCookie: 'demo_buyer_' + Date.now(),
      returnURL: 'http://localhost:4200/punchout-return',
      operation: 'create',
    };

    this.punchoutService.setupPunchout(setupData).subscribe({
      next: (response) => {
        // Redirect to catalog with session
        window.location.href = `http://localhost:4200/catalog?sessionId=${response.sessionId}`;
      },
      error: (error) => {
        console.error('Punchout setup failed:', error);
      },
    });
  }
}
