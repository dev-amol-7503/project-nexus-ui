import { Priority, Project } from "./project.model";
import { User } from "./user.model";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  dueDate: Date;
  estimatedHours?: number;
  actualHours?: number;
  assignee: User;
  project: Project;
  tags: string[];
  comments: Comment[];
  createdAt: Date;
  updatedAt: Date;
  createdBy: User;
}

export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  IN_REVIEW = 'IN_REVIEW',
  COMPLETED = 'COMPLETED'
}

export interface Comment {
  id: number;
  content: string;
  author: User;
  task: Task;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
  dueDate: Date;
  priority: Priority;
  estimatedHours?: number;
  assigneeId: number;
  projectId: number;
  tags: string[];
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: Priority;
  dueDate?: Date;
  estimatedHours?: number;
  actualHours?: number;
  assigneeId?: number;
}