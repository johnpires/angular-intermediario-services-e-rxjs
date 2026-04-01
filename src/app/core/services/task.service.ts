import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Task, CreateTaskDto, UpdateTaskDto } from '../../shared/models/task.model';
import { TaskStateService } from './task-state.service';

/**
 * TaskService — integração com a API REST via HttpClient.
 *
 * Responsabilidades:
 *  1. Fazer chamadas HTTP (GET, POST, PUT, DELETE)
 *  2. Tratar erros com catchError
 *  3. Sincronizar o estado local via TaskStateService após cada operação
 */
@Injectable({ providedIn: 'root' })
export class TaskService {
  private apiUrl = `${environment.apiUrl}/tasks`;

  constructor(
    private http: HttpClient,
    private state: TaskStateService
  ) {}

  /** Carrega todas as tarefas da API e atualiza o estado */
  loadAll(): Observable<Task[]> {
    this.state.setLoading(true);

    return this.http.get<Task[]>(this.apiUrl).pipe(
      tap(tasks => {
        this.state.setTasks(tasks);
        this.state.setLoading(false);
      }),
      catchError(err => {
        this.state.setLoading(false);
        return this.handleError(err);
      })
    );
  }

  /** Cria uma nova tarefa */
  create(dto: CreateTaskDto): Observable<Task> {
    const payload: Omit<Task, 'id'> = {
      ...dto,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return this.http.post<Task>(this.apiUrl, payload).pipe(
      tap(task => this.state.addTask(task)),
      catchError(this.handleError)
    );
  }

  /** Atualiza uma tarefa existente */
  update(id: string, dto: UpdateTaskDto): Observable<Task> {
    return this.http.patch<Task>(`${this.apiUrl}/${id}`, {
      ...dto,
      updatedAt: new Date().toISOString(),
    }).pipe(
      tap(task => this.state.updateTask(task)),
      catchError(this.handleError)
    );
  }

  /** Alterna o status de conclusão de uma tarefa */
  toggleComplete(task: Task): Observable<Task> {
    return this.update(task.id, { completed: !task.completed });
  }

  /** Remove uma tarefa */
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.state.removeTask(id)),
      catchError(this.handleError)
    );
  }

  /** Busca tarefas pelo termo (chama a API com query param) */
  search(term: string): Observable<Task[]> {
    return this.http
      .get<Task[]>(`${this.apiUrl}?q=${encodeURIComponent(term)}`)
      .pipe(
        map(tasks => tasks),
        catchError(this.handleError)
      );
  }

  // ─── Tratamento de erros ────────────────────────────────────────────────

  private handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'Ocorreu um erro desconhecido.';

    if (error.status === 0) {
      // Erro de rede (sem conexão)
      message = 'Sem conexão com o servidor. Verifique sua internet.';
    } else if (error.status === 404) {
      message = 'Recurso não encontrado.';
    } else if (error.status >= 500) {
      message = 'Erro interno do servidor. Tente novamente mais tarde.';
    } else if (error.error?.message) {
      message = error.error.message;
    }

    console.error(`[TaskService] HTTP ${error.status}: ${message}`, error);
    return throwError(() => new Error(message));
  }
}
