import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  private currentUserSub = new BehaviorSubject<any>(null);
  currentUser$ = this.currentUserSub.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    const saved = localStorage.getItem('user');
    if (saved) {
      this.currentUserSub.next(JSON.parse(saved));
    }
  }

  login(mobile: string, role: string) {
    return this.http.post<any>(`${this.apiUrl}/login`, { mobile, role }).pipe(
      tap(res => {
        localStorage.setItem('user', JSON.stringify(res));
        this.currentUserSub.next(res);
      })
    );
  }

  logout() {
    localStorage.removeItem('user');
    this.currentUserSub.next(null);
    this.router.navigate(['/login']);
  }

  getCurrentUser() {
    return this.currentUserSub.value;
  }
}
