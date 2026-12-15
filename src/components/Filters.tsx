import type { SortOption, StatusFilter, TodoFilters, User } from '../types';

interface FiltersProps {
  filters: TodoFilters;
  users: User[];
  onChange: (filters: TodoFilters) => void;
  onClear: () => void;
}

export function Filters({ filters, users, onChange, onClear }: FiltersProps) {
  const hasActiveFilters =
    filters.search !== '' || filters.status !== 'all' || filters.userId !== null;

  return (
    <form
      className="filters"
      role="search"
      onSubmit={(event) => event.preventDefault()}
      aria-label="Busca e filtros de tarefas"
    >
      <div className="field field-search">
        <label htmlFor="search">Buscar tarefa, usuário ou e-mail</label>
        <input
          id="search"
          type="search"
          placeholder="Ex.: delectus, Leanne, gmail…"
          value={filters.search}
          onChange={(event) => onChange({ ...filters, search: event.target.value })}
        />
      </div>

      <div className="field">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          value={filters.status}
          onChange={(event) =>
            onChange({ ...filters, status: event.target.value as StatusFilter })
          }
        >
          <option value="all">Todas</option>
          <option value="completed">Concluídas</option>
          <option value="pending">Pendentes</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="user">Usuário</label>
        <select
          id="user"
          value={filters.userId === null ? '' : String(filters.userId)}
          onChange={(event) =>
            onChange({
              ...filters,
              userId: event.target.value === '' ? null : Number(event.target.value),
            })
          }
        >
          <option value="">Todos os usuários</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="sort">Ordenar por</label>
        <select
          id="sort"
          value={filters.sort}
          onChange={(event) => onChange({ ...filters, sort: event.target.value as SortOption })}
        >
          <option value="id-asc">ID crescente</option>
          <option value="id-desc">ID decrescente</option>
          <option value="title-asc">Título A–Z</option>
          <option value="title-desc">Título Z–A</option>
        </select>
      </div>

      <button type="button" className="btn btn-ghost" onClick={onClear} disabled={!hasActiveFilters}>
        Limpar filtros
      </button>
    </form>
  );
}
