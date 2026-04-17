import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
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
  tasks: Task[] = [];
  isLoading = true;
  newTaskTitle: string = '';

  constructor(
    private readonly taskService: TaskService,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }

  onDeleteTask(taskId: number): void {
    this.taskService.deleteTask(taskId).subscribe({
      next: () => {
        this.tasks = this.tasks.filter((task) => task.id !== taskId);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error deleting task:', error);
      },
    });
  }

  onAddTask(): void {
    const title = this.newTaskTitle.trim();

    if (!title) {
      return;
    }

    this.taskService.addTask(title).subscribe({
      next: (createdTask) => {
        const newTask: Task = {
          userId: 1,
          id: createdTask.id,
          title,
          completed: false,
        };

        this.tasks = [newTask, ...this.tasks];
        this.newTaskTitle = '';
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error adding task:', error);
      },
    });
  }
}
