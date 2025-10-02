import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatChipsModule } from '@angular/material/chips';
import { MatCheckboxModule } from '@angular/material/checkbox'; // ADD THIS

// Services
import { AuthService } from '../../../services/auth.service';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    MatListModule,
    MatChipsModule,
    MatCheckboxModule // ADD THIS
  ],
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  
  currentUser: User | null = null;
  profileForm: FormGroup;
  isEditing = false;
  isLoading = false;
  selectedTab = 0;

  // Mock data for activity and statistics
  recentActivity = [
    {
      action: 'Created project',
      description: 'New Website Development',
      time: '2 hours ago',
      icon: 'add_circle'
    },
    {
      action: 'Completed task',
      description: 'Design Homepage Layout',
      time: '5 hours ago',
      icon: 'check_circle'
    },
    {
      action: 'Commented on',
      description: 'API Integration Task',
      time: '1 day ago',
      icon: 'comment'
    },
    {
      action: 'Updated project',
      description: 'Mobile App Development',
      time: '2 days ago',
      icon: 'update'
    }
  ];

  userStats = {
    projects: 12,
    tasksCompleted: 47,
    tasksInProgress: 8,
    teamMembers: 24
  };

  constructor() {
    this.profileForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      username: ['', [Validators.required, Validators.minLength(3)]],
      phone: [''],
      department: [''],
      position: ['']
    });
  }

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      if (user) {
        this.profileForm.patchValue({
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          username: user.username,
          phone: '+1 (555) 123-4567', // Mock data
          department: 'Engineering',
          position: 'Senior Developer'
        });
      }
    });
  }

  get firstName() { return this.profileForm.get('firstName'); }
  get lastName() { return this.profileForm.get('lastName'); }
  get email() { return this.profileForm.get('email'); }
  get username() { return this.profileForm.get('username'); }

  toggleEdit() {
    this.isEditing = !this.isEditing;
    if (!this.isEditing) {
      // Reset form to original values
      this.profileForm.patchValue({
        firstName: this.currentUser?.firstName,
        lastName: this.currentUser?.lastName,
        email: this.currentUser?.email,
        username: this.currentUser?.username
      });
    }
  }

  saveProfile() {
    if (this.profileForm.valid) {
      this.isLoading = true;
      
      // Simulate API call
      setTimeout(() => {
        this.isLoading = false;
        this.isEditing = false;
        this.snackBar.open('Profile updated successfully', 'Close', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
        
        // Update current user data (in a real app, this would come from the API)
        if (this.currentUser) {
          this.currentUser = {
            ...this.currentUser,
            firstName: this.profileForm.value.firstName,
            lastName: this.profileForm.value.lastName,
            email: this.profileForm.value.email,
            username: this.profileForm.value.username
          };
        }
      }, 1000);
    } else {
      this.profileForm.markAllAsTouched();
    }
  }

  get userInitials(): string {
    if (!this.currentUser) return 'U';
    return `${this.currentUser.firstName.charAt(0)}${this.currentUser.lastName.charAt(0)}`.toUpperCase();
  }

  getMemberSince(): string {
    // Mock join date
    return 'January 2024';
  }

  getSkills(): string[] {
    return ['Angular', 'TypeScript', 'Node.js', 'MongoDB', 'AWS', 'Docker'];
  }

  // Add missing method
  getActivityIconClass(icon: string): string {
    return icon; // Just return the icon name for class
  }

  // Safe role access
  getUserRole(): string {
    return this.currentUser?.role?.name || 'User';
  }
}