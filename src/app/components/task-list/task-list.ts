import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../task-item/task-item';

@Component({
  selector: 'app-task-list',
  imports: [TaskItem, FormsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList implements OnInit {
  tasks = signal<Task[]>([]);
  isLoading = signal(true);
  newTaskTitle = signal('');
  private nextLocalId = -1;

  constructor(private readonly taskService: TaskService) {}

  ngOnInit(): void {
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }

  onDeleteTask(taskId: number): void {
    this.taskService.deleteTask(taskId).subscribe({
      next: () => {
        this.tasks.update((tasks) => tasks.filter((task) => task.id !== taskId));
      },
      error: (error) => {
        console.error('Error deleting task:', error);
      },
    });
  }

  onAddTask(): void {
    const title = this.newTaskTitle().trim();

    if (!title) {
      return;
    }

    this.taskService.addTask(title).subscribe({
      next: () => {
        const newTask: Task = {
          userId: 1,
          id: this.nextLocalId--,
          title,
          completed: false,
        };

        this.tasks.update((tasks) => [newTask, ...tasks]);
        this.newTaskTitle.set('');
      },
      error: (error) => {
        console.error('Error adding task:', error);
      },
    });
  }
}
