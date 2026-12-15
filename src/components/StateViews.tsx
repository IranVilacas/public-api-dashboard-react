export function LoadingView() {
  return (
    <div className="state" role="status" aria-busy="true" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>Carregando dados da JSONPlaceholder…</p>
      <div className="skeleton" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

export function ErrorView({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="state state-error" role="alert">
      <h2>Não foi possível carregar</h2>
      <p>{message}</p>
      <button type="button" className="btn btn-primary" onClick={onRetry}>
        Tentar novamente
      </button>
    </div>
  );
}

export function EmptyView({ onClear }: { onClear: () => void }) {
  return (
    <div className="state" role="status">
      <h2>Nenhuma tarefa encontrada</h2>
      <p>Nenhum resultado combina com a busca e os filtros atuais.</p>
      <button type="button" className="btn btn-primary" onClick={onClear}>
        Limpar busca e filtros
      </button>
    </div>
  );
}
