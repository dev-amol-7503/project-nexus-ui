/*export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
  avatar?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Role {
  id: number;
  name: 'ADMIN' | 'PROJECT_MANAGER' | 'TEAM_MEMBER';
  permissions: string[];
}

export interface LoginRequest {
  username: string;
  password: string;
}


export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
  */
 export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
  avatar?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Role {
  id: number;
  name: 'ADMIN' | 'PROJECT_MANAGER' | 'TEAM_MEMBER' | string; // ADD string to allow mock values
  permissions: string[];
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: 'ADMIN' | 'PROJECT_MANAGER' | 'TEAM_MEMBER' | string; // ADD string to allow mock values
}

export interface AuthResponse {
  token: string;
  user: User;
}