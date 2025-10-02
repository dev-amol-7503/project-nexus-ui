/*import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { Project, ProjectStatus, Priority } from '../models/project.model';
import { Task, TaskStatus } from '../models/task.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private mockUsers: User[] = [
    {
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
    },
    {
      id: 2,
      username: 'alice',
      email: 'alice@projectnexus.com',
      firstName: 'Alice',
      lastName: 'Johnson',
      role: {
        id: 3,
        name: 'TEAM_MEMBER',
        permissions: ['READ_PROJECTS']
      },
      avatar: '',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 3,
      username: 'bob',
      email: 'bob@projectnexus.com',
      firstName: 'Bob',
      lastName: 'Smith',
      role: {
        id: 3,
        name: 'TEAM_MEMBER',
        permissions: ['READ_PROJECTS']
      },
      avatar: '',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  private mockProjects: Project[] = [
    {
      id: 1,
      name: 'Website Redesign',
      description: 'Complete redesign of company website with modern UI/UX',
      status: ProjectStatus.IN_PROGRESS,
      priority: Priority.HIGH,
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-06-30'),
      budget: 50000,
      owner: this.mockUsers[0],
      teamMembers: [this.mockUsers[1], this.mockUsers[2]],
      tasks: [],
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date()
    },
    {
      id: 2,
      name: 'Mobile App Development',
      description: 'Develop cross-platform mobile application for customer engagement',
      status: ProjectStatus.PLANNING,
      priority: Priority.MEDIUM,
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-09-30'),
      budget: 75000,
      owner: this.mockUsers[0],
      teamMembers: [this.mockUsers[1]],
      tasks: [],
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date()
    },
    {
      id: 3,
      name: 'API Integration',
      description: 'Integrate third-party APIs for payment processing and analytics',
      status: ProjectStatus.COMPLETED,
      priority: Priority.HIGH,
      startDate: new Date('2023-11-01'),
      endDate: new Date('2024-01-31'),
      budget: 25000,
      owner: this.mockUsers[0],
      teamMembers: [this.mockUsers[2]],
      tasks: [],
      createdAt: new Date('2023-10-15'),
      updatedAt: new Date()
    }
  ];

  private mockTasks: Task[] = [
    {
      id: 1,
      title: 'Design Homepage Layout',
      description: 'Create wireframes and mockups for the new homepage',
      status: TaskStatus.COMPLETED,
      priority: Priority.HIGH,
      dueDate: new Date('2024-02-15'),
      estimatedHours: 8,
      actualHours: 6,
      assignee: this.mockUsers[0],
      project: this.mockProjects[0],
      tags: ['design', 'ui/ux'],
      comments: [],
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date(),
      createdBy: this.mockUsers[0]
    },
    {
      id: 2,
      title: 'Implement User Authentication',
      description: 'Set up login, registration, and password reset functionality',
      status: TaskStatus.IN_PROGRESS,
      priority: Priority.HIGH,
      dueDate: new Date('2024-03-01'),
      estimatedHours: 16,
      actualHours: 8,
      assignee: this.mockUsers[1],
      project: this.mockProjects[0],
      tags: ['backend', 'security'],
      comments: [],
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date(),
      createdBy: this.mockUsers[0]
    },
    {
      id: 3,
      title: 'Mobile App UI Design',
      description: 'Design the user interface for the mobile application',
      status: TaskStatus.TODO,
      priority: Priority.MEDIUM,
      dueDate: new Date('2024-03-15'),
      estimatedHours: 12,
      assignee: this.mockUsers[0],
      project: this.mockProjects[1],
      tags: ['design', 'mobile'],
      comments: [],
      createdAt: new Date('2024-02-01'),
      updatedAt: new Date(),
      createdBy: this.mockUsers[0]
    }
  ];

  constructor() {
    // Link tasks to projects
    this.mockProjects[0].tasks = this.mockTasks.filter(task => task.project.id === 1);
    this.mockProjects[1].tasks = this.mockTasks.filter(task => task.project.id === 2);
    this.mockProjects[2].tasks = this.mockTasks.filter(task => task.project.id === 3);
  }

  getProjects() {
    return of(this.mockProjects);
  }

  getMyProjects() {
    return of(this.mockProjects);
  }

  getProject(id: number) {
    const project = this.mockProjects.find(p => p.id === id);
    return of(project);
  }

  getTasks() {
    return of(this.mockTasks);
  }

  getMyTasks() {
    return of(this.mockTasks.filter(task => task.assignee.id === 1)); // Demo user's tasks
  }

  updateTaskStatus(taskId: number, status: TaskStatus) {
    const task = this.mockTasks.find(t => t.id === taskId);
    if (task) {
      task.status = status;
      task.updatedAt = new Date();
    }
    return of(task);
  }
}
  */
import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { Project, ProjectStatus, Priority } from '../models/project.model';
import { Task, TaskStatus } from '../models/task.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private mockUsers: User[] = [
    {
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
    },
    {
      id: 2,
      username: 'alice',
      email: 'alice@projectnexus.com',
      firstName: 'Alice',
      lastName: 'Johnson',
      role: {
        id: 3,
        name: 'TEAM_MEMBER',
        permissions: ['READ_PROJECTS']
      },
      avatar: '',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 3,
      username: 'bob',
      email: 'bob@projectnexus.com',
      firstName: 'Bob',
      lastName: 'Smith',
      role: {
        id: 3,
        name: 'TEAM_MEMBER',
        permissions: ['READ_PROJECTS']
      },
      avatar: '',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  private mockProjects: Project[] = [
    {
      id: 1,
      name: 'Website Redesign',
      description: 'Complete redesign of company website with modern UI/UX',
      status: ProjectStatus.IN_PROGRESS,
      priority: Priority.HIGH,
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-06-30'),
      budget: 50000,
      owner: this.mockUsers[0],
      teamMembers: [this.mockUsers[1], this.mockUsers[2]],
      tasks: [],
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date()
    },
    {
      id: 2,
      name: 'Mobile App Development',
      description: 'Develop cross-platform mobile application for customer engagement',
      status: ProjectStatus.PLANNING,
      priority: Priority.MEDIUM,
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-09-30'),
      budget: 75000,
      owner: this.mockUsers[0],
      teamMembers: [this.mockUsers[1]],
      tasks: [],
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date()
    },
    {
      id: 3,
      name: 'API Integration',
      description: 'Integrate third-party APIs for payment processing and analytics',
      status: ProjectStatus.COMPLETED,
      priority: Priority.HIGH,
      startDate: new Date('2023-11-01'),
      endDate: new Date('2024-01-31'),
      budget: 25000,
      owner: this.mockUsers[0],
      teamMembers: [this.mockUsers[2]],
      tasks: [],
      createdAt: new Date('2023-10-15'),
      updatedAt: new Date()
    }
  ];

  private mockTasks: Task[] = [
    {
      id: 1,
      title: 'Design Homepage Layout',
      description: 'Create wireframes and mockups for the new homepage',
      status: TaskStatus.COMPLETED,
      priority: Priority.HIGH,
      dueDate: new Date('2024-02-15'),
      estimatedHours: 8,
      actualHours: 6,
      assignee: this.mockUsers[0],
      project: this.mockProjects[0],
      tags: ['design', 'ui/ux'],
      comments: [],
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date(),
      createdBy: this.mockUsers[0]
    },
    {
      id: 2,
      title: 'Implement User Authentication',
      description: 'Set up login, registration, and password reset functionality',
      status: TaskStatus.IN_PROGRESS,
      priority: Priority.HIGH,
      dueDate: new Date('2024-03-01'),
      estimatedHours: 16,
      actualHours: 8,
      assignee: this.mockUsers[1],
      project: this.mockProjects[0],
      tags: ['backend', 'security'],
      comments: [],
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date(),
      createdBy: this.mockUsers[0]
    },
    {
      id: 3,
      title: 'Mobile App UI Design',
      description: 'Design the user interface for the mobile application',
      status: TaskStatus.TODO,
      priority: Priority.MEDIUM,
      dueDate: new Date('2024-03-15'),
      estimatedHours: 12,
      assignee: this.mockUsers[0],
      project: this.mockProjects[1],
      tags: ['design', 'mobile'],
      comments: [],
      createdAt: new Date('2024-02-01'),
      updatedAt: new Date(),
      createdBy: this.mockUsers[0]
    }
  ];

  constructor() {
    // Link tasks to projects
    this.mockProjects[0].tasks = this.mockTasks.filter(task => task.project.id === 1);
    this.mockProjects[1].tasks = this.mockTasks.filter(task => task.project.id === 2);
    this.mockProjects[2].tasks = this.mockTasks.filter(task => task.project.id === 3);
  }

  // ADD THIS METHOD
  getCurrentUser(): User {
    return this.mockUsers[0]; // Return demo user
  }

  getProjects() {
    return of(this.mockProjects);
  }

  getMyProjects() {
    return of(this.mockProjects);
  }

  getProject(id: number) {
    const project = this.mockProjects.find(p => p.id === id);
    // Return a default project if not found to avoid undefined
    return of(project || this.getDefaultProject());
  }

  getTasks() {
    return of(this.mockTasks);
  }

  getMyTasks() {
    return of(this.mockTasks.filter(task => task.assignee.id === 1)); // Demo user's tasks
  }

  updateTaskStatus(taskId: number, status: TaskStatus) {
    const task = this.mockTasks.find(t => t.id === taskId);
    if (task) {
      task.status = status;
      task.updatedAt = new Date();
      return of(task);
    }
    // Return a default task if not found to avoid undefined
    return of(this.getDefaultTask());
  }

  // Helper methods to avoid undefined returns
  private getDefaultProject(): Project {
    return {
      id: 0,
      name: 'Project Not Found',
      description: 'The requested project could not be found',
      status: ProjectStatus.PLANNING,
      priority: Priority.LOW,
      startDate: new Date(),
      endDate: new Date(),
      owner: this.mockUsers[0],
      teamMembers: [],
      tasks: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  private getDefaultTask(): Task {
    return {
      id: 0,
      title: 'Task Not Found',
      description: 'The requested task could not be found',
      status: TaskStatus.TODO,
      priority: Priority.LOW,
      dueDate: new Date(),
      assignee: this.mockUsers[0],
      project: this.mockProjects[0],
      tags: [],
      comments: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: this.mockUsers[0]
    };
  }
}