/*import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

import { User, LoginRequest, RegisterRequest, AuthResponse } from '../models/user.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  
  private apiUrl = `${environment.apiUrl}/auth`;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);

  public currentUser$ = this.currentUserSubject.asObservable();
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor() {
    this.checkExistingToken();
  }

  private checkExistingToken(): void {
    const token = localStorage.getItem('auth_token');
    if (token) {
      this.getCurrentUser().subscribe({
        next: (user) => {
          this.currentUserSubject.next(user);
          this.isLoggedInSubject.next(true);
        },
        error: () => {
          this.logout();
        }
      });
    }
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials)
      .pipe(
        tap(response => {
          localStorage.setItem('auth_token', response.token);
          this.currentUserSubject.next(response.user);
          this.isLoggedInSubject.next(true);
          this.router.navigate(['/dashboard']);
        })
      );
  }

  register(userData: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, userData)
      .pipe(
        tap(response => {
          localStorage.setItem('auth_token', response.token);
          this.currentUserSubject.next(response.user);
          this.isLoggedInSubject.next(true);
          this.router.navigate(['/dashboard']);
        })
      );
  }

  logout(): void {
    this.http.post(`${this.apiUrl}/logout`, {}).subscribe();
    
    localStorage.removeItem('auth_token');
    this.currentUserSubject.next(null);
    this.isLoggedInSubject.next(false);
    this.router.navigate(['/login']);
  }

  getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/me`);
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  hasRole(role: string): boolean {
    const user = this.currentUserSubject.value;
    return user ? user.role.name === role : false;
  }

  getCurrentUserValue(): User | null {
    return this.currentUserSubject.value;
  }
} */
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

import { User, LoginRequest, RegisterRequest, AuthResponse } from '../models/user.model';
import { environment } from '../../../environments/environment';
import { MockAuthService } from './mock-auth.service'; // ADD THIS

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private mockAuthService = inject(MockAuthService); // ADD THIS
  
  private apiUrl = `${environment.apiUrl}/auth`;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);

  public currentUser$ = this.currentUserSubject.asObservable();
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor() {
    this.checkExistingToken();
  }

  private checkExistingToken(): void {
    const token = this.getToken();
    if (token) {
      // For now, use mock service until backend is ready
      this.mockAuthService.getCurrentUser().subscribe({
        next: (user) => {
          this.currentUserSubject.next(user);
          this.isLoggedInSubject.next(true);
        },
        error: () => {
          this.logout();
        }
      });
    }
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    // Use mock service until backend is ready
    return this.mockAuthService.login(credentials).pipe(
      tap(response => {
        this.currentUserSubject.next(response.user);
        this.isLoggedInSubject.next(true);
      })
    );
  }

  register(userData: RegisterRequest): Observable<AuthResponse> {
    // Use mock service until backend is ready
    return this.mockAuthService.register(userData).pipe(
      tap(response => {
        this.currentUserSubject.next(response.user);
        this.isLoggedInSubject.next(true);
      })
    );
  }

  logout(): void {
    this.mockAuthService.logout();
    this.currentUserSubject.next(null);
    this.isLoggedInSubject.next(false);
  }

  getCurrentUser(): Observable<User> {
    return this.mockAuthService.getCurrentUser();
  }

  getToken(): string | null {
    return this.mockAuthService.getToken();
  }

  hasRole(role: string): boolean {
    return this.mockAuthService.hasRole(role);
  }

  getCurrentUserValue(): User | null {
    return this.mockAuthService.getCurrentUserValue();
  }
}