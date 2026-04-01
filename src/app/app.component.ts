import { Component } from '@angular/core';
import { TaskListComponent } from './features/task-list/task-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskListComponent],
  template: `<app-task-list />`,
})
export class AppComponent {}
