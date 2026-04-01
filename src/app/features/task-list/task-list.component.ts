import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { TaskService } from '../../core/services/task.service';
import { TaskStateService } from '../../core/services/task-state.service';
import { TaskItemComponent } from '../task-item/task-item.component';
import { TaskFormComponent } from '../task-form/task-form.component';
import { TaskFilter } from '../../shared/models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TaskItemComponent, TaskFormComponent],
  templateUrl: './task-list.component.html',
})
export class TaskListComponent implements OnInit {
  // Streams do estado — usamos async pipe no template (sem subscribe manual)
  readonly filteredTasks$ = this.state.filteredTasks$;
  readonly activeCount$ = this.state.activeCount$;
  readonly loading$ = this.state.loading$;
  readonly filter$ = this.state.filter$;

  // FormControl para busca com debounce
  readonly searchControl = new FormControl('');

  showForm = false;

  constructor(
    private taskService: TaskService,
    private state: TaskStateService
  ) {}

  ngOnInit(): void {
    // Carrega tarefas da API na inicialização
    this.taskService.loadAll().subscribe();

    // Busca reativa: espera 300ms após a última digitação antes de filtrar
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(term => this.state.setSearch(term ?? ''));
  }

  setFilter(filter: TaskFilter): void {
    this.state.setFilter(filter);
  }

  clearCompleted(): void {
    // Demonstra o uso de getValue() em BehaviorSubject
    const tasks = this.state['tasksSubject']?.getValue() ?? [];
    const completedIds = tasks.filter(t => t.completed).map(t => t.id);
    completedIds.forEach(id => this.taskService.delete(id).subscribe());
  }
}
