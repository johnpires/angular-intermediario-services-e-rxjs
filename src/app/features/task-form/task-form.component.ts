import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TaskService } from '../../core/services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
})
export class TaskFormComponent {
  @Output() created = new EventEmitter<void>();

  form: FormGroup;
  submitting = false;
  error = '';

  constructor(private fb: FormBuilder, private taskService: TaskService) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
    });
  }

  get titleControl() {
    return this.form.get('title')!;
  }

  submit(): void {
    if (this.form.invalid || this.submitting) return;

    this.submitting = true;
    this.error = '';

    this.taskService.create(this.form.value).subscribe({
      next: () => {
        this.submitting = false;
        this.form.reset();
        this.created.emit();
      },
      error: (err: Error) => {
        this.submitting = false;
        this.error = err.message;
      },
    });
  }
}
