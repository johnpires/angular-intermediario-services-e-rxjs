import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest, map } from 'rxjs';
import { Task, TaskFilter } from '../../shared/models/task.model';

/**
 * TaskStateService — gerenciamento de estado reativo com BehaviorSubject.
 *
 * Conceito central: BehaviorSubject mantém o último valor emitido e o
 * entrega imediatamente para novos subscribers — ideal para estado global.
 */
@Injectable({ providedIn: 'root' })
export class TaskStateService {
  // Estado interno: apenas o service modifica esses subjects
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  private filterSubject = new BehaviorSubject<TaskFilter>('all');
  private searchSubject = new BehaviorSubject<string>('');
  private loadingSubject = new BehaviorSubject<boolean>(false);

  // Streams públicos (somente leitura para os componentes)
  readonly tasks$ = this.tasksSubject.asObservable();
  readonly filter$ = this.filterSubject.asObservable();
  readonly loading$ = this.loadingSubject.asObservable();

  /**
   * filteredTasks$ — combina tarefas, filtro e busca com combineLatest.
   * Recalcula automaticamente sempre que qualquer um dos streams mudar.
   */
  readonly filteredTasks$: Observable<Task[]> = combineLatest([
    this.tasks$,
    this.filter$,
    this.searchSubject,
  ]).pipe(
    map(([tasks, filter, search]) => {
      let result = tasks;

      // Aplica filtro de status
      if (filter === 'active') {
        result = result.filter(t => !t.completed);
      } else if (filter === 'completed') {
        result = result.filter(t => t.completed);
      }

      // Aplica busca textual
      if (search.trim()) {
        const term = search.toLowerCase();
        result = result.filter(
          t =>
            t.title.toLowerCase().includes(term) ||
            (t.description ?? '').toLowerCase().includes(term)
        );
      }

      return result;
    })
  );

  /** Total de tarefas ativas (não concluídas) */
  readonly activeCount$: Observable<number> = this.tasks$.pipe(
    map(tasks => tasks.filter(t => !t.completed).length)
  );

  // ─── Mutações de estado ──────────────────────────────────────────────────

  setTasks(tasks: Task[]): void {
    this.tasksSubject.next(tasks);
  }

  addTask(task: Task): void {
    const current = this.tasksSubject.getValue();
    this.tasksSubject.next([task, ...current]);
  }

  updateTask(updated: Task): void {
    const current = this.tasksSubject.getValue();
    this.tasksSubject.next(
      current.map(t => (t.id === updated.id ? updated : t))
    );
  }

  removeTask(id: string): void {
    const current = this.tasksSubject.getValue();
    this.tasksSubject.next(current.filter(t => t.id !== id));
  }

  setFilter(filter: TaskFilter): void {
    this.filterSubject.next(filter);
  }

  setSearch(term: string): void {
    this.searchSubject.next(term);
  }

  setLoading(loading: boolean): void {
    this.loadingSubject.next(loading);
  }
}
