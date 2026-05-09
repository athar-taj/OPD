import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="navbar" *ngIf="(auth.currentUser$ | async) as session; else unauthNav">
      <div class="nav-brand">
        <span class="nav-logo">🏥</span>
        <span class="nav-title">OPD System ({{session.role}})</span>
      </div>
      <div class="nav-links">
        <a routerLink="/patients" routerLinkActive="active" id="nav-patients" *ngIf="session.role === 'DOCTOR'">Patients</a>
        <a routerLink="/doctors" routerLinkActive="active" id="nav-doctors">Consultants</a>
        <a routerLink="/appointments" routerLinkActive="active" id="nav-appointments">Appointments</a>
        <a routerLink="/consultations" routerLinkActive="active" id="nav-consultations" *ngIf="session.role === 'DOCTOR'">Consultations</a>
        
        <div class="dropdown" (click)="toggleDropdown()">
          <div class="user-profile">
            <span class="avatar">{{ session.user.name.charAt(0) }}</span>
            <span class="user-name">{{ session.user.name }}</span>
            <span class="dropdown-arrow">▼</span>
          </div>
          <div class="dropdown-menu" *ngIf="showDropdown">
            <div class="dropdown-header">
              <p style="font-weight: 600; margin: 0;">{{ session.user.name }}</p>
              <p style="font-size: 0.8rem; color: var(--text-secondary); margin: 0;">{{ session.user.phone || session.user.mobile }}</p>
            </div>
            <hr style="border: none; border-top: 1px solid var(--border); margin: 0.5rem 0;">
            <a (click)="logout()" class="dropdown-item" style="color: var(--accent-red); cursor: pointer;">
              🚪 Logout
            </a>
          </div>
        </div>
      </div>
    </nav>
    <ng-template #unauthNav>
      <nav class="navbar">
        <div class="nav-brand"><span class="nav-logo">🏥</span><span class="nav-title">OPD System</span></div>
        <div class="nav-links">
          <a routerLink="/login" routerLinkActive="active">Login</a>
        </div>
      </nav>
    </ng-template>
    <main class="main-content">
      <router-outlet />
    </main>
  `,
  styles: [`
    :host { display: block; min-height: 100vh; }
    .navbar {
      display: flex; align-items: center; justify-content: space-between;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      padding: 0 2rem; height: 64px;
      box-shadow: 0 2px 20px rgba(0,0,0,0.4);
      position: sticky; top: 0; z-index: 100;
    }
    .nav-brand { display: flex; align-items: center; gap: 0.6rem; }
    .nav-logo { font-size: 1.5rem; }
    .nav-title { font-size: 1.25rem; font-weight: 700; color: #e2e8f0; letter-spacing: 0.5px; }
    .nav-links { display: flex; gap: 1rem; align-items: center; }
    .nav-links a {
      color: #94a3b8; text-decoration: none; padding: 0.5rem 1.1rem;
      border-radius: 8px; font-size: 0.9rem; font-weight: 500;
      transition: all 0.2s ease;
    }
    .nav-links a:hover { background: rgba(255,255,255,0.08); color: #e2e8f0; }
    .nav-links a.active { background: #3b82f6; color: #fff; }
    .main-content { padding: 2rem; max-width: 1200px; margin: 0 auto; }

    /* Dropdown Styles */
    .dropdown { position: relative; margin-left: 1rem; cursor: pointer; }
    .user-profile { 
      display: flex; align-items: center; gap: 0.5rem; padding: 0.4rem 0.8rem;
      background: rgba(255,255,255,0.1); border-radius: 20px; transition: 0.2s;
    }
    .user-profile:hover { background: rgba(255,255,255,0.2); }
    .avatar { 
      width: 28px; height: 28px; background: var(--accent-blue); color: white;
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      font-weight: bold; font-size: 0.9rem;
    }
    .user-name { color: white; font-weight: 500; font-size: 0.9rem; }
    .dropdown-arrow { color: #94a3b8; font-size: 0.7rem; margin-left: 0.2rem; }
    
    .dropdown-menu {
      position: absolute; top: 110%; right: 0; background: var(--bg-card);
      border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.15);
      min-width: 200px; padding: 0.5rem 0; border: 1px solid var(--border);
      animation: fadeIn 0.2s ease;
    }
    .dropdown-header { padding: 0.5rem 1rem; }
    .dropdown-item { 
      display: block; padding: 0.6rem 1rem; color: var(--text-primary) !important; 
      border-radius: 0 !important;
    }
    .dropdown-item:hover { background: var(--bg-body) !important; color: var(--accent-red) !important; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
  `]
})
export class App {
  title = 'OPD System';
  showDropdown = false;

  constructor(public auth: AuthService) {}

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  logout() {
    this.showDropdown = false;
    this.auth.logout();
  }
}
