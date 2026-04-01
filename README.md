# Task Manager — Angular Intermediário: Services e RxJS

Projeto final do curso **Angular Intermediário: Services e RxJS** da plataforma [Destino Dev](https://destinodev.com).

## 📋 Sobre o Projeto

Um sistema completo de gerenciamento de tarefas (To-Do) construído com Angular, demonstrando na prática os conceitos de:

- **Services** com injeção de dependências
- **RxJS** — Observables, BehaviorSubject, operadores
- **HttpClient** com interceptors de autenticação
- **Gerenciamento de estado** reativo
- **async pipe** nos templates
- Comunicação reativa entre componentes

## 🚀 Tecnologias

- Angular 17+
- RxJS 7+
- TypeScript 5+
- Angular CLI
- SCSS

## 📦 Funcionalidades

- ✅ Criar, editar e excluir tarefas
- ✅ Filtrar tarefas por status (todas, ativas, concluídas)
- ✅ Busca reativa com debounce
- ✅ Contador de tarefas pendentes em tempo real
- ✅ Persistência via API REST (simulada com JSON Server)
- ✅ Interceptor HTTP para logs e tratamento de erros
- ✅ Estado global gerenciado com BehaviorSubject

## ⚙️ Configuração e Execução

### Pré-requisitos

- Node.js 18+
- npm 9+
- Angular CLI: `npm install -g @angular/cli`

### Instalação

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd angular-intermediario-services-e-rxjs

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# Edite o .env com suas configurações

# 4. Inicie o servidor de desenvolvimento
ng serve

# 5. (Opcional) Inicie o JSON Server para simular a API
npx json-server --watch db.json --port 3001
```

A aplicação estará disponível em `http://localhost:4200`.

## 🗂️ Estrutura do Projeto

```
src/
├── app/
│   ├── core/
│   │   ├── interceptors/
│   │   │   └── http-logger.interceptor.ts   # Log e tratamento de erros HTTP
│   │   └── services/
│   │       ├── task.service.ts              # CRUD de tarefas via HttpClient
│   │       └── task-state.service.ts        # Estado reativo com BehaviorSubject
│   ├── shared/
│   │   ├── models/
│   │   │   └── task.model.ts               # Interface Task e enums
│   │   └── pipes/
│   │       └── filter-tasks.pipe.ts        # Pipe para filtrar tarefas
│   ├── features/
│   │   ├── task-list/
│   │   │   ├── task-list.component.ts      # Lista de tarefas com async pipe
│   │   │   └── task-list.component.html
│   │   ├── task-item/
│   │   │   ├── task-item.component.ts      # Item individual de tarefa
│   │   │   └── task-item.component.html
│   │   └── task-form/
│   │       ├── task-form.component.ts      # Formulário reativo
│   │       └── task-form.component.html
│   └── app.component.ts
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
└── db.json                                 # Dados mock para JSON Server
```

## 📚 Conceitos Demonstrados

### Services e DI
```typescript
// O TaskStateService usa BehaviorSubject para estado reativo
@Injectable({ providedIn: 'root' })
export class TaskStateService {
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  tasks$ = this.tasksSubject.asObservable();
  // ...
}
```

### RxJS Operators
```typescript
// Busca reativa com debounce e distinctUntilChanged
this.searchControl.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap(term => this.taskService.search(term))
).subscribe(tasks => this.filteredTasks = tasks);
```

### Async Pipe
```html
<!-- Sem subscription manual no componente -->
<app-task-item
  *ngFor="let task of tasks$ | async"
  [task]="task"
/>
```

## 🔄 Scripts Disponíveis

```bash
ng serve          # Desenvolvimento (http://localhost:4200)
ng build          # Build de produção
ng test           # Testes unitários
ng lint           # Verificação de código
```

## 📖 Recursos de Aprendizado

- [Documentação Angular Services](https://angular.io/guide/services)
- [Guia RxJS](https://rxjs.dev/guide/overview)
- [Angular HttpClient](https://angular.io/guide/http)
- [Destino Dev — Curso Angular Intermediário](https://destinodev.com)
