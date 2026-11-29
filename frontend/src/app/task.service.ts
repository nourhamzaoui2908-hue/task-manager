import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Task {
  id?: number;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string | null;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly api = 'http://localhost:8082/api/tasks';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Task[]> {
    return this.http.get<Task[]>(this.api);
  }

  create(task: Task): Observable<Task> {
    return this.http.post<Task>(this.api, task);
  }

  update(task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.api}/${task.id}`, task);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}
