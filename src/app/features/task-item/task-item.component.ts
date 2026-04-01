import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../shared/models/task.model';
import { TaskService } from '../../core/services/task.service';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-item.component.html',
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;

  isEditing = false;
  editTitle = '';

  constructor(private taskService: TaskService) {}

  toggle(): void {
    this.taskService.toggleComplete(this.task).subscribe();
  }

  startEdit(): void {
    this.isEditing = true;
    this.editTitle = this.task.title;
  }

  saveEdit(): void {
    if (this.editTitle.trim() && this.editTitle !== this.task.title) {
      this.taskService.update(this.task.id, { title: this.editTitle }).subscribe();
    }
    this.isEditing = false;
  }

  cancelEdit(): void {
    this.isEditing = false;
  }

  delete(): void {
    this.taskService.delete(this.task.id).subscribe();
  }
}
