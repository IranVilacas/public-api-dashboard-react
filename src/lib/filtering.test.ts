import { describe, expect, it } from 'vitest';
import type { Todo, TodoFilters, User } from '../types';
import { computeStats, filterTodos, normalize } from './filtering';

const users: User[] = [
  { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'leanne@example.com' },
  { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'ervin@example.com' },
];

const todos: Todo[] = [
  { userId: 1, id: 1, title: 'revisar relatório', completed: false },
  { userId: 1, id: 2, title: 'enviar proposta', completed: true },
  { userId: 2, id: 3, title: 'atualizar relatório mensal', completed: true },
  { userId: 2, id: 4, title: 'agendar reunião', completed: false },
];

const base: TodoFilters = { search: '', status: 'all', userId: null, sort: 'id-asc' };

describe('normalize', () => {
  it('remove acentos e baixa a caixa', () => {
    expect(normalize('  ConcluÍda Ção ')).toBe('concluida cao');
  });
});

describe('filterTodos', () => {
  it('retorna tudo sem filtros, ordenado por id', () => {
    expect(filterTodos(todos, users, base).map((t) => t.id)).toEqual([1, 2, 3, 4]);
  });

  it('busca por título ignorando acentos', () => {
    const result = filterTodos(todos, users, { ...base, search: 'relatorio' });
    expect(result.map((t) => t.id)).toEqual([1, 3]);
  });

  it('busca por nome e e-mail do usuário', () => {
    expect(filterTodos(todos, users, { ...base, search: 'leanne' }).map((t) => t.id)).toEqual([
      1, 2,
    ]);
    expect(
      filterTodos(todos, users, { ...base, search: 'ervin@example' }).map((t) => t.id),
    ).toEqual([3, 4]);
  });

  it('filtra por status concluída/pendente', () => {
    expect(filterTodos(todos, users, { ...base, status: 'completed' }).map((t) => t.id)).toEqual(
      [2, 3],
    );
    expect(filterTodos(todos, users, { ...base, status: 'pending' }).map((t) => t.id)).toEqual([
      1, 4,
    ]);
  });

  it('filtra por usuário e combina com status', () => {
    const result = filterTodos(todos, users, { ...base, userId: 2, status: 'pending' });
    expect(result.map((t) => t.id)).toEqual([4]);
  });

  it('ordena por título A–Z, Z–A e id decrescente sem mutar o original', () => {
    expect(filterTodos(todos, users, { ...base, sort: 'title-asc' }).map((t) => t.id)).toEqual([
      4, 3, 2, 1,
    ]);
    expect(filterTodos(todos, users, { ...base, sort: 'title-desc' }).map((t) => t.id)).toEqual([
      1, 2, 3, 4,
    ]);
    expect(filterTodos(todos, users, { ...base, sort: 'id-desc' }).map((t) => t.id)).toEqual([
      4, 3, 2, 1,
    ]);
    expect(todos.map((t) => t.id)).toEqual([1, 2, 3, 4]);
  });

  it('retorna lista vazia quando nada combina', () => {
    expect(filterTodos(todos, users, { ...base, search: 'inexistente' })).toEqual([]);
  });
});

describe('computeStats', () => {
  it('calcula totais e percentual de conclusão', () => {
    const stats = computeStats(users, [{}, {}, {}], todos);
    expect(stats).toEqual({
      totalUsers: 2,
      totalPosts: 3,
      totalTodos: 4,
      completedTodos: 2,
      pendingTodos: 2,
      completionRate: 50,
    });
  });

  it('não divide por zero sem tarefas', () => {
    expect(computeStats([], [], []).completionRate).toBe(0);
  });
});
