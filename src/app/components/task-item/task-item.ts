import { Component, Input } from '@angular/core';
import { Task } from '../../models/task.model';

@Component({
  standalone: true,
  selector: 'app-task-item',
  imports: [],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem {
  @Input() task?: Task;
}
