import { useCallback, useEffect, useState } from 'react';
import { fetchDashboardData } from '../api/jsonPlaceholder';
import type { DashboardData } from '../types';

export type DashboardState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: DashboardData };

/**
 * Carrega os dados do dashboard expondo os três estados que a UI precisa:
 * carregando, erro (com retry) e sucesso.
 */
export function useDashboardData() {
  const [state, setState] = useState<DashboardState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading' });

    fetchDashboardData(controller.signal)
      .then((data) => setState({ status: 'success', data }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setState({
          status: 'error',
          message:
            error instanceof Error
              ? error.message
              : 'Algo deu errado ao carregar os dados. Tente novamente.',
        });
      });

    // Cancela a requisição se o componente sair da tela ou houver retry.
    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  return { state, retry };
}
