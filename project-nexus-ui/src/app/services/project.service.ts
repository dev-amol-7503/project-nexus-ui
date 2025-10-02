/*import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Project, ProjectStatus, CreateProjectRequest, UpdateProjectRequest } from '../models/project.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/projects`;

  getProjects(page: number = 0, size: number = 10, status?: ProjectStatus): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    if (status) {
      params = params.set('status', status);
    }

    return this.http.get<any>(this.apiUrl, { params });
  }

  getProject(id: number): Observable<Project> {
    return this.http.get<Project>(`${this.apiUrl}/${id}`);
  }

  createProject(project: CreateProjectRequest): Observable<Project> {
    return this.http.post<Project>(this.apiUrl, project);
  }

  updateProject(id: number, project: UpdateProjectRequest): Observable<Project> {
    return this.http.put<Project>(`${this.apiUrl}/${id}`, project);
  }

  deleteProject(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getProjectTasks(projectId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${projectId}/tasks`);
  }

  addTeamMember(projectId: number, userId: number): Observable<Project> {
    return this.http.post<Project>(`${this.apiUrl}/${projectId}/team-members`, { userId });
  }

  removeTeamMember(projectId: number, userId: number): Observable<Project> {
    return this.http.delete<Project>(`${this.apiUrl}/${projectId}/team-members/${userId}`);
  }

  getMyProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/my-projects`);
  }
}
  */
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs'; // ADD of import

import { Project, ProjectStatus, CreateProjectRequest, UpdateProjectRequest } from '../models/project.model';
import { environment } from '../../../environments/environment';
import { MockDataService } from './mock-data.service';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private http = inject(HttpClient);
  private mockDataService = inject(MockDataService);
  private apiUrl = `${environment.apiUrl}/projects`;

  getProjects(page: number = 0, size: number = 10, status?: ProjectStatus): Observable<any> {
    // Use mock data until backend is ready
    return this.mockDataService.getProjects();
  }

  getProject(id: number): Observable<Project> {
    // Use mock data until backend is ready
    return this.mockDataService.getProject(id);
  }

  createProject(project: CreateProjectRequest): Observable<Project> {
    // For now, return mock observable
    const newProject: Project = {
      id: Date.now(),
      name: project.name,
      description: project.description,
      status: ProjectStatus.PLANNING,
      priority: project.priority,
      startDate: project.startDate,
      endDate: project.endDate,
      budget: project.budget,
      owner: this.mockDataService.getCurrentUser(), // You'll need to add this method to MockDataService
      teamMembers: [],
      tasks: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    return of(newProject);
  }

  updateProject(id: number, project: UpdateProjectRequest): Observable<Project> {
    // For now, return mock observable
    return this.mockDataService.getProject(id);
  }

  deleteProject(id: number): Observable<void> {
    // For now, return empty observable
    return of(void 0);
  }

  getProjectTasks(projectId: number): Observable<any> {
    // For now, return empty array
    return of([]);
  }

  addTeamMember(projectId: number, userId: number): Observable<Project> {
    // For now, return mock project
    return this.mockDataService.getProject(projectId);
  }

  removeTeamMember(projectId: number, userId: number): Observable<Project> {
    // For now, return mock project
    return this.mockDataService.getProject(projectId);
  }

  getMyProjects(): Observable<Project[]> {
    // Use mock data until backend is ready
    return this.mockDataService.getMyProjects();
  }
}