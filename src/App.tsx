import { useMemo, useState } from 'react';
import { Filters } from './components/Filters';
import { StatsCards } from './components/StatsCards';
import { EmptyView, ErrorView, LoadingView } from './components/StateViews';
import { TodoList } from './components/TodoList';
import { useDashboardData } from './hooks/useDashboardData';
import { computeStats, filterTodos, userNameById } from './lib/filtering';
import type { TodoFilters } from './types';

const PAGE_SIZE = 20;

const DEFAULT_FILTERS: TodoFilters = {
  search: '',
  status: 'all',
  userId: null,
  sort: 'id-asc',
};

export default function App() {
  const { state, retry } = useDashboardData();
  const [filters, setFilters] = useState<TodoFilters>(DEFAULT_FILTERS);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const data = state.status === 'success' ? state.data : null;

  const stats = useMemo(
    () => (data ? computeStats(data.users, data.posts, data.todos) : null),
    [data],
  );

  const filteredTodos = useMemo(
    () => (data ? filterTodos(data.todos, data.users, filters) : []),
    [data, filters],
  );

  const userNames = useMemo(
    () => (data ? userNameById(data.users) : new Map<number, string>()),
    [data],
  );

  function handleFiltersChange(next: TodoFilters) {
    setFilters(next);
    setVisibleCount(PAGE_SIZE);
  }

  function clearFilters() {
    handleFiltersChange(DEFAULT_FILTERS);
  }

  return (
    <div className="page">
      <header className="header">
        <p className="eyebrow">React · TypeScript · Vite</p>
        <h1>Public API Dashboard</h1>
        <p className="subtitle">
          Consumo da API pública{' '}
          <a href="https://jsonplaceholder.typicode.com" target="_blank" rel="noreferrer">
            JSONPlaceholder
          </a>{' '}
          (sem chave): usuários, posts e tarefas com busca, filtros, ordenação e estados de
          carregamento, erro e vazio.
        </p>
      </header>

      <main>
        {state.status === 'loading' && <LoadingView />}

        {state.status === 'error' && <ErrorView message={state.message} onRetry={retry} />}

        {state.status === 'success' && stats && (
          <>
            <StatsCards stats={stats} />

            <Filters
              filters={filters}
              users={state.data.users}
              onChange={handleFiltersChange}
              onClear={clearFilters}
            />

            <p className="result-count" aria-live="polite">
              {filteredTodos.length}{' '}
              {filteredTodos.length === 1 ? 'tarefa encontrada' : 'tarefas encontradas'}
              {filteredTodos.length > visibleCount &&
                ` — mostrando as primeiras ${visibleCount}`}
            </p>

            {filteredTodos.length === 0 ? (
              <EmptyView onClear={clearFilters} />
            ) : (
              <>
                <TodoList todos={filteredTodos.slice(0, visibleCount)} userNames={userNames} />
                {visibleCount < filteredTodos.length && (
                  <div className="load-more">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                    >
                      Mostrar mais {Math.min(PAGE_SIZE, filteredTodos.length - visibleCount)}{' '}
                      tarefas
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>
          Projeto de portfólio — dados fictícios da JSONPlaceholder. Código com testes (Vitest +
          Testing Library) e CI no GitHub Actions.
        </p>
      </footer>
    </div>
  );
}
