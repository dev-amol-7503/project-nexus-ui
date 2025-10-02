import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDragDrop, moveItemInArray, transferArrayItem, CdkDrag, CdkDropList } from '@angular/cdk/drag-drop';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';

// Services
import { TaskService } from '../../../services/task.service';
import { AuthService } from '../../../services/auth.service';

// Models
import { Task, TaskStatus } from '../../../models/task.model';

interface TaskColumn {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  color: string;
}

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [
    CommonModule,
    CdkDropList,
    CdkDrag,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatMenuModule,
    MatProgressSpinnerModule,
    MatDividerModule
  ],
  templateUrl: './task-board.component.html',
  styleUrls: ['./task-board.component.scss']
})
export class TaskBoardComponent implements OnInit {
  private taskService = inject(TaskService);
  private authService = inject(AuthService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);
  
  columns: TaskColumn[] = [
    {
      title: 'To Do',
      status: TaskStatus.TODO,
      tasks: [],
      color: '#94a3b8'
    },
    {
      title: 'In Progress',
      status: TaskStatus.IN_PROGRESS,
      tasks: [],
      color: '#3b82f6'
    },
    {
      title: 'In Review',
      status: TaskStatus.IN_REVIEW,
      tasks: [],
      color: '#f59e0b'
    },
    {
      title: 'Completed',
      status: TaskStatus.COMPLETED,
      tasks: [],
      color: '#10b981'
    }
  ];
  
  isLoading = true;
  currentUser = this.authService.getCurrentUserValue();

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.isLoading = true;
    this.taskService.getMyTasks().subscribe({
      next: (tasks) => {
        this.organizeTasksByStatus(tasks);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading tasks:', error);
        this.isLoading = false;
        this.snackBar.open('Error loading tasks', 'Close', { duration: 3000 });
      }
    });
  }

  organizeTasksByStatus(tasks: Task[]) {
    // Clear all columns first
    this.columns.forEach(column => column.tasks = []);
    
    // Organize tasks by status
    tasks.forEach(task => {
      const column = this.columns.find(col => col.status === task.status);
      if (column) {
        column.tasks.push(task);
      }
    });
  }

  drop(event: CdkDragDrop<Task[]>) {
    if (event.previousContainer === event.container) {
      // Move within same column
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      // Move to different column - update task status
      const task = event.previousContainer.data[event.previousIndex];
      const newStatus = event.container.id as TaskStatus;
      
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );

      // Update task status in backend
      this.updateTaskStatus(task, newStatus);
    }
  }

  updateTaskStatus(task: Task, newStatus: TaskStatus) {
    this.taskService.updateTaskStatus(task.id, newStatus).subscribe({
      next: (updatedTask) => {
        task.status = updatedTask.status;
        this.snackBar.open('Task status updated', 'Close', { duration: 2000 });
      },
      error: (error) => {
        console.error('Error updating task status:', error);
        this.snackBar.open('Error updating task status', 'Close', { duration: 3000 });
        // Revert the change on error
        this.loadTasks();
      }
    });
  }

  getPriorityColor(priority: string): string {
    return priority.toLowerCase();
  }

  getDaysRemaining(dueDate: Date): number {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  isTaskOverdue(task: Task): boolean {
    return this.getDaysRemaining(task.dueDate) < 0 && task.status !== TaskStatus.COMPLETED;
  }

  getTaskAssignees(task: Task): string {
    return task.assignee ? `${task.assignee.firstName} ${task.assignee.lastName}` : 'Unassigned';
  }

  viewTask(task: Task) {
    // Implement task detail view
    console.log('View task:', task);
  }

  editTask(task: Task) {
    // Implement task edit
    console.log('Edit task:', task);
  }

  deleteTask(task: Task) {
    if (confirm(`Are you sure you want to delete "${task.title}"?`)) {
      this.taskService.deleteTask(task.id).subscribe({
        next: () => {
          this.snackBar.open('Task deleted successfully', 'Close', { duration: 3000 });
          this.loadTasks();
        },
        error: (error) => {
          console.error('Error deleting task:', error);
          this.snackBar.open('Error deleting task', 'Close', { duration: 3000 });
        }
      });
    }
  }

  canEditTask(task: Task): boolean {
    const currentUser = this.authService.getCurrentUserValue();
    return currentUser?.role.name === 'ADMIN' || 
           currentUser?.role.name === 'PROJECT_MANAGER' ||
           task.assignee.id === currentUser?.id;
  }

  getColumnStats() {
    return this.columns.map(column => ({
      title: column.title,
      count: column.tasks.length,
      color: column.color
    }));
  }

  createNewTask() {
    // Implement create task dialog
    console.log('Create new task');
  }
}