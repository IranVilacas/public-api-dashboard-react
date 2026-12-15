import type { Todo } from '../types';

interface TodoListProps {
  todos: Todo[];
  userNames: Map<number, string>;
}

export function TodoList({ todos, userNames }: TodoListProps) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className="todo-item">
          <span
            className={`badge ${todo.completed ? 'badge-done' : 'badge-pending'}`}
            aria-label={todo.completed ? 'Concluída' : 'Pendente'}
          >
            {todo.completed ? '✓ Concluída' : '• Pendente'}
          </span>
          <div className="todo-text">
            <span className="todo-title">{todo.title}</span>
            <span className="todo-meta">
              #{todo.id} · {userNames.get(todo.userId) ?? `Usuário ${todo.userId}`}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
