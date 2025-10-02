/*import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of, delay, tap } from 'rxjs';
import { User, AuthResponse, LoginRequest, RegisterRequest } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class MockAuthService {
  private router = inject(Router);
  
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);

  public currentUser$ = this.currentUserSubject.asObservable();
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  // Mock user data
  private mockUser: User = {
    id: 1,
    username: 'demo',
    email: 'demo@projectnexus.com',
    firstName: 'Demo',
    lastName: 'User',
    role: {
      id: 2,
      name: 'PROJECT_MANAGER',
      permissions: ['READ_PROJECTS', 'WRITE_PROJECTS', 'MANAGE_TASKS']
    },
    avatar: '',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  constructor() {
    // Check for existing session on initialization
    const token = localStorage.getItem('auth_token');
    if (token) {
      this.currentUserSubject.next(this.mockUser);
      this.isLoggedInSubject.next(true);
    }
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    // Simulate API call delay
    return of({
      token: 'mock-jwt-token-' + Date.now(),
      user: this.mockUser
    }).pipe(
      delay(1000), // Simulate network delay
      tap(response => {
        if (credentials.username === 'demo' && credentials.password === 'demo123') {
          localStorage.setItem('auth_token', response.token);
          this.currentUserSubject.next(response.user);
          this.isLoggedInSubject.next(true);
          this.router.navigate(['/dashboard']);
        } else {
          throw new Error('Invalid credentials. Use demo/demo123');
        }
      })
    );
  }

  register(userData: RegisterRequest): Observable<AuthResponse> {
    // Create new mock user for registration
    const newUser: User = {
      id: Date.now(),
      username: userData.username,
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      role: {
        id: 3,
        name: userData.role || 'TEAM_MEMBER',
        permissions: ['READ_PROJECTS']
      },
      avatar: '',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    return of({
      token: 'mock-jwt-token-' + Date.now(),
      user: newUser
    }).pipe(
      delay(1000),
      tap(response => {
        localStorage.setItem('auth_token', response.token);
        this.currentUserSubject.next(response.user);
        this.isLoggedInSubject.next(true);
        this.router.navigate(['/dashboard']);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    this.currentUserSubject.next(null);
    this.isLoggedInSubject.next(false);
    this.router.navigate(['/login']);
  }

  getCurrentUser(): Observable<User> {
    return of(this.mockUser);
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
}
  */
 import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of, delay, tap } from 'rxjs';
import { User, AuthResponse, LoginRequest, RegisterRequest } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class MockAuthService {
  private router = inject(Router);
  
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);

  public currentUser$ = this.currentUserSubject.asObservable();
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  // Mock user data
  private mockUser: User = {
    id: 1,
    username: 'demo',
    email: 'demo@projectnexus.com',
    firstName: 'Demo',
    lastName: 'User',
    role: {
      id: 2,
      name: 'PROJECT_MANAGER',
      permissions: ['READ_PROJECTS', 'WRITE_PROJECTS', 'MANAGE_TASKS']
    },
    avatar: '',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  constructor() {
    // Check for existing session on initialization
    const token = localStorage.getItem('auth_token');
    if (token) {
      this.currentUserSubject.next(this.mockUser);
      this.isLoggedInSubject.next(true);
    }
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    // Simulate API call delay
    return of({
      token: 'mock-jwt-token-' + Date.now(),
      user: this.mockUser
    }).pipe(
      delay(1000), // Simulate network delay
      tap(response => {
        if (credentials.username === 'demo' && credentials.password === 'demo123') {
          localStorage.setItem('auth_token', response.token);
          this.currentUserSubject.next(response.user);
          this.isLoggedInSubject.next(true);
          this.router.navigate(['/dashboard']);
        } else {
          throw new Error('Invalid credentials. Use demo/demo123');
        }
      })
    );
  }

  register(userData: RegisterRequest): Observable<AuthResponse> {
    // Validate role to ensure it's one of the allowed values
    const validRole = this.getValidRole(userData.role);
    
    // Create new mock user for registration
    const newUser: User = {
      id: Date.now(),
      username: userData.username,
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      role: {
        id: 3,
        name: validRole,
        permissions: this.getPermissionsForRole(validRole)
      },
      avatar: '',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    return of({
      token: 'mock-jwt-token-' + Date.now(),
      user: newUser
    }).pipe(
      delay(1000),
      tap(response => {
        localStorage.setItem('auth_token', response.token);
        this.currentUserSubject.next(response.user);
        this.isLoggedInSubject.next(true);
        this.router.navigate(['/dashboard']);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    this.currentUserSubject.next(null);
    this.isLoggedInSubject.next(false);
    this.router.navigate(['/login']);
  }

  getCurrentUser(): Observable<User> {
    return of(this.mockUser);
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

  // Helper methods
  private getValidRole(role?: string): 'ADMIN' | 'PROJECT_MANAGER' | 'TEAM_MEMBER' {
    if (role === 'ADMIN' || role === 'PROJECT_MANAGER' || role === 'TEAM_MEMBER') {
      return role;
    }
    return 'TEAM_MEMBER'; // Default role
  }

  private getPermissionsForRole(role: 'ADMIN' | 'PROJECT_MANAGER' | 'TEAM_MEMBER'): string[] {
    switch (role) {
      case 'ADMIN':
        return ['READ_PROJECTS', 'WRITE_PROJECTS', 'MANAGE_TASKS', 'MANAGE_USERS', 'MANAGE_ROLES'];
      case 'PROJECT_MANAGER':
        return ['READ_PROJECTS', 'WRITE_PROJECTS', 'MANAGE_TASKS'];
      case 'TEAM_MEMBER':
      default:
        return ['READ_PROJECTS'];
    }
  }
}