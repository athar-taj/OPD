import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PatientService } from '../../services/patient.service';
import { DoctorService } from '../../services/doctor.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="card login-card">
        <h2>Welcome to OPD</h2>
        <p class="subtitle">{{ isRegister ? 'Create an account' : 'Please login to continue' }}</p>
        
        <form (ngSubmit)="submit()" #authForm="ngForm">
          <div class="form-group">
            <label>Role</label>
            <select class="input" [(ngModel)]="form.role" name="role" required>
              <option value="PATIENT">Patient</option>
              <option value="DOCTOR">Doctor (Consultant)</option>
            </select>
          </div>
          
          <ng-container *ngIf="isRegister">
            <div class="form-group">
              <label>Full Name</label>
              <input class="input" type="text" [(ngModel)]="form.name" name="name" placeholder="Enter full name" required>
            </div>
            
            <div class="form-group" *ngIf="form.role === 'PATIENT'">
              <label>Gender</label>
              <select class="input" [(ngModel)]="form.gender" name="gender" required>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </ng-container>

          <div class="form-group">
            <label>Mobile Number</label>
            <input class="input" type="text" [(ngModel)]="form.mobile" name="mobile" placeholder="Enter 10-digit mobile" required pattern="[0-9]{10}" minlength="10" maxlength="10" (input)="form.mobile = form.mobile.replace(/[^0-9]/g, '')">
          </div>

          <div *ngIf="error" class="alert alert-error">{{ error }}</div>
          <div *ngIf="success" class="alert alert-success">{{ success }}</div>

          <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;" [disabled]="!authForm.form.valid">
            {{ isRegister ? 'Register' : 'Login' }}
          </button>
          
          <div style="text-align: center; margin-top: 1rem; font-size: 0.9rem;">
            <a href="javascript:void(0)" (click)="toggleMode()" style="color: var(--accent-blue);">
              {{ isRegister ? 'Already have an account? Login' : 'Need an account? Register' }}
            </a>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-container { display: flex; justify-content: center; align-items: center; min-height: 80vh; }
    .login-card { width: 100%; max-width: 400px; padding: 2rem; }
    .login-card h2 { text-align: center; margin-bottom: 0.5rem; }
    .subtitle { text-align: center; color: var(--text-secondary); margin-bottom: 2rem; font-size: 0.9rem; }
    .alert { position: relative; top: 0; right: 0; z-index: 1; animation: none; padding: 0.8rem; margin-top: 1rem; margin-bottom: 0; min-width: auto; }
  `]
})
export class LoginComponent {
  isRegister = false;
  form: any = { mobile: '', role: 'PATIENT', name: '', gender: 'Male' };
  error = '';
  success = '';

  constructor(
    private authService: AuthService,
    private patientService: PatientService,
    private doctorService: DoctorService,
    private router: Router, 
    private cdr: ChangeDetectorRef
  ) {}

  toggleMode() {
    this.isRegister = !this.isRegister;
    this.error = '';
    this.success = '';
  }

  submit() {
    this.error = '';
    if (this.isRegister) {
      if (this.form.role === 'PATIENT') {
        this.patientService.register({ name: this.form.name, phone: this.form.mobile, gender: this.form.gender, age: 30, ageUnit: 'Years' }).subscribe({
          next: () => { this.success = 'Registered! Logging in...'; this.cdr.detectChanges(); this.doLogin(); },
          error: (e) => { this.error = e.error?.message || 'Registration failed'; this.cdr.detectChanges(); }
        });
      } else {
        this.doctorService.register({ name: this.form.name, mobile: this.form.mobile }).subscribe({
          next: () => { this.success = 'Registered! Logging in...'; this.cdr.detectChanges(); this.doLogin(); },
          error: (e) => { this.error = e.error?.message || 'Registration failed'; this.cdr.detectChanges(); }
        });
      }
    } else {
      this.doLogin();
    }
  }

  doLogin() {
    this.authService.login(this.form.mobile, this.form.role).subscribe({
      next: () => { this.router.navigate(['/appointments']); },
      error: (err) => { 
        this.error = err.error || 'Login failed. User not found.'; 
        if(typeof this.error === 'object') this.error = 'Invalid credentials';
        this.cdr.detectChanges();
      }
    });
  }
}
