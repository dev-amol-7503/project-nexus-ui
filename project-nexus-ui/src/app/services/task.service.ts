/*import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Task, TaskStatus, CreateTaskRequest, UpdateTaskRequest } from '../models/task.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/tasks`;

  getTasks(
    page: number = 0, 
    size: number = 10, 
    status?: TaskStatus, 
    assigneeId?: number
  ): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    if (status) {
      params = params.set('status', status);
    }

    if (assigneeId) {
      params = params.set('assigneeId', assigneeId.toString());
    }

    return this.http.get<any>(this.apiUrl, { params });
  }

  getTask(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.apiUrl}/${id}`);
  }

  createTask(task: CreateTaskRequest): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task);
  }

  updateTask(id: number, task: UpdateTaskRequest): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/${id}`, task);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  updateTaskStatus(id: number, status: TaskStatus): Observable<Task> {
    return this.http.patch<Task>(`${this.apiUrl}/${id}/status`, { status });
  }

  getTaskComments(taskId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${taskId}/comments`);
  }

  addComment(taskId: number, content: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/${taskId}/comments`, { content });
  }

  getMyTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}/my-tasks`);
  }
}
  */
 import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs'; // ADD of import

import { Task, TaskStatus, CreateTaskRequest, UpdateTaskRequest } from '../models/task.model';
import { environment } from '../../../environments/environment';
import { MockDataService } from './mock-data.service';
import { Priority } from '../models/project.model'; // ADD THIS IMPORT

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private http = inject(HttpClient);
  private mockDataService = inject(MockDataService);
  private apiUrl = `${environment.apiUrl}/tasks`;

  getTasks(
    page: number = 0, 
    size: number = 10, 
    status?: TaskStatus, 
    assigneeId?: number
  ): Observable<any> {
    // Use mock data until backend is ready
    return this.mockDataService.getTasks();
  }

  getTask(id: number): Observable<Task> {
    // For now, return mock task
    const tasks = this.mockDataService.getTasks(); // You'll need to implement getTaskById in MockDataService
    return of({
      id: id,
      title: 'Sample Task',
      description: 'This is a sample task',
      status: TaskStatus.TODO,
      priority: Priority.MEDIUM,
      dueDate: new Date(),
      assignee: { id: 1, firstName: 'Demo', lastName: 'User' } as any,
      project: { id: 1, name: 'Sample Project' } as any,
      tags: [],
      comments: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: { id: 1, firstName: 'Demo', lastName: 'User' } as any
    });
  }

  createTask(task: CreateTaskRequest): Observable<Task> {
    // For now, return mock task
    const newTask: Task = {
      id: Date.now(),
      title: task.title,
      description: task.description,
      status: TaskStatus.TODO,
      priority: task.priority,
      dueDate: task.dueDate,
      estimatedHours: task.estimatedHours,
      assignee: { id: task.assigneeId, firstName: 'User', lastName: 'Name' } as any,
      project: { id: task.projectId, name: 'Project' } as any,
      tags: task.tags,
      comments: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: { id: 1, firstName: 'Demo', lastName: 'User' } as any
    };
    return of(newTask);
  }

  updateTask(id: number, task: UpdateTaskRequest): Observable<Task> {
    // For now, return mock task
    return this.getTask(id);
  }

  deleteTask(id: number): Observable<void> {
    // For now, return empty observable
    return of(void 0);
  }

  updateTaskStatus(id: number, status: TaskStatus): Observable<Task> {
    // Use mock data until backend is ready
    return this.mockDataService.updateTaskStatus(id, status);
  }

  getTaskComments(taskId: number): Observable<any> {
    // For now, return empty array
    return of([]);
  }

  addComment(taskId: number, content: string): Observable<any> {
    // For now, return mock comment
    return of({
      id: Date.now(),
      content: content,
      author: { id: 1, firstName: 'Demo', lastName: 'User' },
      createdAt: new Date()
    });
  }

  getMyTasks(): Observable<Task[]> {
    // Use mock data until backend is ready
    return this.mockDataService.getMyTasks();
  }
}