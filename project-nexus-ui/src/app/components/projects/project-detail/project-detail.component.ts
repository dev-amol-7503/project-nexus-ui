import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';
import { MatListModule } from '@angular/material/list';
import { MatSnackBar } from '@angular/material/snack-bar';

// Services
import { ProjectService } from '../../../services/project.service';
import { Project, ProjectStatus } from '../../../models/project.model';
import { TaskStatus } from '../../../models/task.model';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    MatTabsModule,
    MatListModule
  ],
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.scss']
})
export class ProjectDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private projectService = inject(ProjectService);
  private snackBar = inject(MatSnackBar);
  
  project: Project | null = null;
  isLoading = true;

  // Computed properties
  get completedTasksCount(): number {
    if (!this.project) return 0;
    return this.project.tasks.filter(t => t.status === TaskStatus.COMPLETED).length;
  }

  get totalTasksCount(): number {
    return this.project?.tasks.length || 0;
  }

  get progressPercentage(): number {
    if (!this.project || this.totalTasksCount === 0) return 0;
    return (this.completedTasksCount / this.totalTasksCount) * 100;
  }

  get teamMembersCount(): number {
    return this.project?.teamMembers.length || 0;
  }

  get formattedBudget(): string {
    if (!this.project?.budget) return 'Not specified';
    return `$${this.project.budget.toLocaleString()}`;
  }

  ngOnInit() {
    const projectId = this.route.snapshot.paramMap.get('id');
    if (projectId) {
      this.loadProject(parseInt(projectId));
    }
  }

  loadProject(id: number) {
    this.isLoading = true;
    this.projectService.getProject(id).subscribe({
      next: (project) => {
        this.project = project;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading project:', error);
        this.isLoading = false;
        this.snackBar.open('Error loading project', 'Close', { duration: 3000 });
        this.router.navigate(['/projects']);
      }
    });
  }

  getStatusColor(status: ProjectStatus): string {
    switch (status) {
      case ProjectStatus.PLANNING: return 'planning';
      case ProjectStatus.IN_PROGRESS: return 'in-progress';
      case ProjectStatus.COMPLETED: return 'completed';
      case ProjectStatus.ON_HOLD: return 'on-hold';
      default: return 'basic';
    }
  }

  getPriorityClass(priority: string): string {
    return priority.toLowerCase();
  }

  goBack() {
    this.router.navigate(['/projects']);
  }

  getMemberInitials(firstName: string, lastName: string): string {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  }
}