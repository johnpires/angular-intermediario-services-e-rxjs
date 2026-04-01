import { Pipe, PipeTransform } from '@angular/core';
import { Task, TaskFilter } from '../models/task.model';

/**
 * FilterTasksPipe — filtra tarefas sem precisar de lógica no componente.
 *
 * Uso no template:
 *   {{ tasks | filterTasks: 'active' }}
 */
@Pipe({
  name: 'filterTasks',
  standalone: true,
  pure: true, // Recalcula apenas quando os inputs mudam
})
export class FilterTasksPipe implements PipeTransform {
  transform(tasks: Task[] | null, filter: TaskFilter): Task[] {
    if (!tasks) return [];
    switch (filter) {
      case 'active':
        return tasks.filter(t => !t.completed);
      case 'completed':
        return tasks.filter(t => t.completed);
      default:
        return tasks;
    }
  }
}
