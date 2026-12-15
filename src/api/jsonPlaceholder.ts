import type { DashboardData, Post, Todo, User } from '../types';

/**
 * JSONPlaceholder é uma API pública e gratuita para testes/prototipagem.
 * Não exige chave nem cadastro: https://jsonplaceholder.typicode.com
 */
export const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

async function fetchJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      signal,
      headers: { Accept: 'application/json' },
    });
  } catch (error) {
    // Cancelamento (ex.: componente desmontado) não é erro para o usuário.
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new Error('Não foi possível conectar à API. Verifique sua internet e tente de novo.');
  }

  if (!response.ok) {
    throw new Error(`A API respondeu com erro ${response.status}. Tente novamente em instantes.`);
  }

  return (await response.json()) as T;
}

/** Busca usuários, posts e tarefas em paralelo. */
export async function fetchDashboardData(signal?: AbortSignal): Promise<DashboardData> {
  const [users, posts, todos] = await Promise.all([
    fetchJson<User[]>('/users', signal),
    fetchJson<Post[]>('/posts', signal),
    fetchJson<Todo[]>('/todos', signal),
  ]);
  return { users, posts, todos };
}
