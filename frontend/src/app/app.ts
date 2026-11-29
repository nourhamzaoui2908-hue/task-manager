import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task, TaskService } from './task.service';

@Component({
  imports: [FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  tasks = signal<Task[]>([]);
  error = signal<string>('');

  title = '';
  description = '';
  dueDate = '';

  constructor(private service: TaskService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.error.set('');
      },
      error: (err) => {
        console.error('Erreur chargement:', err);
        this.error.set(`Erreur ${err.status}: ${err.message}`);
      },
    });
  }

  add() {
    if (!this.title.trim()) return;

    const task: Task = {
      title: this.title.trim(),
      description: this.description.trim(),
      completed: false,
      dueDate: this.dueDate || null,
    };

    this.service.create(task).subscribe({
      next: () => {
        this.title = '';
        this.description = '';
        this.dueDate = '';
        this.load();
      },
      error: (err) => {
        console.error('Erreur Backend:', err);
        this.error.set(`Erreur ${err.status}: ${err.message}`);
      },
    });
  }

  toggle(task: Task) {
    const updated = { ...task, completed: !task.completed };

    this.service.update(updated).subscribe({
      next: () => this.load(),
      error: (err) => {
        console.error('Erreur modification:', err);
        this.error.set(`Erreur ${err.status}: ${err.message}`);
      },
    });
  }

  remove(id: number) {
    this.service.delete(id).subscribe({
      next: () => this.load(),
      error: (err) => {
        console.error('Erreur suppression:', err);
        this.error.set(`Erreur ${err.status}: ${err.message}`);
      },
    });
  }
}
