import type { Todo, TodoFilters, User } from '../types';

/** Remove acentos e baixa a caixa para a busca ser tolerante ("concluida" acha "concluída"). */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function userNameById(users: User[]): Map<number, string> {
  return new Map(users.map((user) => [user.id, user.name]));
}

/**
 * Aplica busca + filtros + ordenação sobre as tarefas.
 * Função pura (sem fetch, sem React) para ser fácil de testar isoladamente.
 */
export function filterTodos(todos: Todo[], users: User[], filters: TodoFilters): Todo[] {
  const term = normalize(filters.search);
  const names = userNameById(users);
  const emails = new Map(users.map((user) => [user.id, user.email]));

  const filtered = todos.filter((todo) => {
    if (filters.status === 'completed' && !todo.completed) return false;
    if (filters.status === 'pending' && todo.completed) return false;
    if (filters.userId !== null && todo.userId !== filters.userId) return false;
    if (!term) return true;

    const haystack = normalize(
      `${todo.title} ${names.get(todo.userId) ?? ''} ${emails.get(todo.userId) ?? ''}`,
    );
    return haystack.includes(term);
  });

  // Cópia antes de ordenar: nunca mutar o array original vindo da API.
  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case 'id-desc':
        return b.id - a.id;
      case 'title-asc':
        return a.title.localeCompare(b.title, 'pt-BR');
      case 'title-desc':
        return b.title.localeCompare(a.title, 'pt-BR');
      case 'id-asc':
      default:
        return a.id - b.id;
    }
  });
}

export interface DashboardStats {
  totalUsers: number;
  totalPosts: number;
  totalTodos: number;
  completedTodos: number;
  pendingTodos: number;
  completionRate: number; // 0–100
}

export function computeStats(users: User[], posts: unknown[], todos: Todo[]): DashboardStats {
  const completedTodos = todos.filter((todo) => todo.completed).length;
  return {
    totalUsers: users.length,
    totalPosts: posts.length,
    totalTodos: todos.length,
    completedTodos,
    pendingTodos: todos.length - completedTodos,
    completionRate: todos.length === 0 ? 0 : Math.round((completedTodos / todos.length) * 100),
  };
}
