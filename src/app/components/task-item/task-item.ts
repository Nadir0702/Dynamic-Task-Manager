import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../../models/task.model';

@Component({
  standalone: true,
  selector: 'app-task-item',
  imports: [],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem {
  @Input({ required: true }) task!: Task;

  @Output() deleteTask = new EventEmitter<number>();

  onDelete(): void {
    if (this.task && typeof this.task.id === 'number') {
      this.deleteTask.emit(this.task.id);
    }
  }
}
