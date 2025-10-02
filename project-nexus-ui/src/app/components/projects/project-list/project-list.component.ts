import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';

// Services
import { ProjectService } from '../../../services/project.service';
import { AuthService } from '../../../services/auth.service';

// Models
import { Project, ProjectStatus } from '../../../models/project.model';
import { TaskStatus } from '../../../models/task.model';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatMenuModule,
    MatDividerModule,
    MatTooltipModule
  ],
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.scss']
})
export class ProjectListComponent implements OnInit {
  private projectService = inject(ProjectService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);
  
  projects: Project[] = [];
  filteredProjects: Project[] = [];
  isLoading = true;
  searchTerm = '';
  statusFilter: ProjectStatus | 'ALL' = 'ALL';
  
  // Statistics
  stats = {
    total: 0,
    planning: 0,
    inProgress: 0,
    completed: 0,
    onHold: 0
  };

  readonly ProjectStatus = ProjectStatus;

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.isLoading = true;
    this.projectService.getMyProjects().subscribe({
      next: (projects) => {
        this.projects = projects;
        this.filteredProjects = projects;
        this.calculateStats();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading projects:', error);
        this.isLoading = false;
        this.snackBar.open('Error loading projects', 'Close', { duration: 3000 });
      }
    });
  }

  calculateStats() {
    this.stats = {
      total: this.projects.length,
      planning: this.projects.filter(p => p.status === ProjectStatus.PLANNING).length,
      inProgress: this.projects.filter(p => p.status === ProjectStatus.IN_PROGRESS).length,
      completed: this.projects.filter(p => p.status === ProjectStatus.COMPLETED).length,
      onHold: this.projects.filter(p => p.status === ProjectStatus.ON_HOLD).length
    };
  }

  filterProjects() {
    this.filteredProjects = this.projects.filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           project.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesStatus = this.statusFilter === 'ALL' || project.status === this.statusFilter;
      return matchesSearch && matchesStatus;
    });
  }

  onSearchChange(searchTerm: string) {
    this.searchTerm = searchTerm;
    this.filterProjects();
  }

  onStatusFilterChange(status: ProjectStatus | 'ALL') {
    this.statusFilter = status;
    this.filterProjects();
  }

  getProgressPercentage(project: Project): number {
    const totalTasks = project.tasks.length;
    if (totalTasks === 0) return 0;
    
    const completedTasks = project.tasks.filter(task => task.status === TaskStatus.COMPLETED).length;
    return (completedTasks / totalTasks) * 100;
  }

  // Add the missing method
  getCompletedTasksCount(project: Project): number {
    return project.tasks.filter(task => task.status === TaskStatus.COMPLETED).length;
  }

  getStatusColor(status: ProjectStatus): string {
    switch (status) {
      case ProjectStatus.PLANNING: return 'planning';
      case ProjectStatus.IN_PROGRESS: return 'in-progress';
      case ProjectStatus.COMPLETED: return 'completed';
      case ProjectStatus.ON_HOLD: return 'on-hold';
      case ProjectStatus.CANCELLED: return 'cancelled';
      default: return 'basic';
    }
  }

  getPriorityColor(priority: string): string {
    return priority.toLowerCase();
  }

  canEditProject(project: Project): boolean {
    const currentUser = this.authService.getCurrentUserValue();
    return currentUser?.role?.name === 'ADMIN' || 
           currentUser?.role?.name === 'PROJECT_MANAGER' ||
           project.owner.id === currentUser?.id;
  }

  viewProject(project: Project) {
    this.router.navigate(['/projects', project.id]);
  }

  editProject(project: Project) {
    // Navigate to edit page or open edit dialog
    this.router.navigate(['/projects', project.id, 'edit']);
  }

  deleteProject(project: Project) {
    // Implement delete confirmation dialog
    if (confirm(`Are you sure you want to delete "${project.name}"?`)) {
      this.projectService.deleteProject(project.id).subscribe({
        next: () => {
          this.snackBar.open('Project deleted successfully', 'Close', { duration: 3000 });
          this.loadProjects();
        },
        error: (error) => {
          console.error('Error deleting project:', error);
          this.snackBar.open('Error deleting project', 'Close', { duration: 3000 });
        }
      });
    }
  }

  createNewProject() {
    this.router.navigate(['/projects/new']);
  }

  getDaysRemaining(endDate: Date): number {
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  isProjectOverdue(project: Project): boolean {
    return this.getDaysRemaining(project.endDate) < 0 && project.status !== ProjectStatus.COMPLETED;
  }

  getMemberInitials(firstName: string, lastName: string): string {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  }
}