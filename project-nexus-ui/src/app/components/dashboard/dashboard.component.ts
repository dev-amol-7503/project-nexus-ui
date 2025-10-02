import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// Services
import { ProjectService } from '../../services/project.service';
import { TaskService } from '../../services/task.service';
import { AuthService } from '../../services/auth.service';

// Models
import { Project } from '../../models/project.model';
import { Task, TaskStatus } from '../../models/task.model'; // IMPORT TaskStatus

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatChipsModule,
    MatCheckboxModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  private projectService = inject(ProjectService);
  private taskService = inject(TaskService);
  private authService = inject(AuthService);
  
  recentProjects: Project[] = [];
  myTasks: Task[] = [];
  stats = {
    totalProjects: 0,
    completedProjects: 0,
    activeTasks: 0,
    overdueTasks: 0
  };
  isLoading = true;
  currentUser = this.authService.getCurrentUserValue();

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.isLoading = true;

    // Load recent projects
    this.projectService.getMyProjects().subscribe({
      next: (projects) => {
        this.recentProjects = projects.slice(0, 5);
        this.stats.totalProjects = projects.length;
        this.stats.completedProjects = projects.filter(p => p.status === 'COMPLETED').length;
      },
      error: (error) => {
        console.error('Error loading projects:', error);
      }
    });

    // Load user's tasks
    this.taskService.getMyTasks().subscribe({
      next: (tasks) => {
        this.myTasks = tasks.slice(0, 8);
        this.stats.activeTasks = tasks.length;
        
        // Calculate overdue tasks
        const now = new Date();
        this.stats.overdueTasks = tasks.filter(task => 
          new Date(task.dueDate) < now && task.status !== TaskStatus.COMPLETED
        ).length;
        
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading tasks:', error);
        this.isLoading = false;
      }
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'primary';
      case 'ON_HOLD': return 'warn';
      default: return 'accent';
    }
  }

  getPriorityColor(priority: string): string {
    switch (priority) {
      case 'URGENT': return 'warn';
      case 'HIGH': return 'accent';
      case 'MEDIUM': return 'primary';
      default: return 'basic';
    }
  }

  isOverdue(task: Task): boolean {
    return new Date(task.dueDate) < new Date() && task.status !== TaskStatus.COMPLETED;
  }

  toggleTaskStatus(task: Task) {
    const newStatus = task.status === TaskStatus.COMPLETED ? TaskStatus.TODO : TaskStatus.COMPLETED;
    this.taskService.updateTaskStatus(task.id, newStatus).subscribe({
      next: (updatedTask) => {
        task.status = updatedTask.status;
        this.loadDashboardData(); // Refresh stats
      },
      error: (error) => {
        console.error('Error updating task status:', error);
      }
    });
  }

  getProgressPercentage(project: Project): number {
    const totalTasks = project.tasks.length;
    if (totalTasks === 0) return 0;
    
    const completedTasks = project.tasks.filter(task => task.status === TaskStatus.COMPLETED).length;
    return (completedTasks / totalTasks) * 100;
  }
}