import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';

const users = [
  { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'leanne@example.com' },
  { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'ervin@example.com' },
];
const posts = [{ userId: 1, id: 1, title: 'primeiro post', body: 'texto' }];
const todos = [
  { userId: 1, id: 1, title: 'revisar relatorio', completed: false },
  { userId: 1, id: 2, title: 'enviar proposta', completed: true },
  { userId: 2, id: 3, title: 'agendar reuniao', completed: false },
];

function mockSuccessfulFetch() {
  vi.stubGlobal(
    'fetch',
    vi.fn((url: string) => {
      const body = url.endsWith('/users') ? users : url.endsWith('/posts') ? posts : todos;
      return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(body) });
    }),
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('App', () => {
  it('mostra carregamento e depois estatísticas e tarefas', async () => {
    mockSuccessfulFetch();
    render(<App />);

    expect(screen.getByText(/carregando dados/i)).toBeInTheDocument();

    expect(await screen.findByText('3 tarefas encontradas')).toBeInTheDocument();
    expect(screen.getByText('revisar relatorio')).toBeInTheDocument();
    expect(screen.getByText('33%')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '33');
  });

  it('busca filtra as tarefas e estado vazio permite limpar', async () => {
    mockSuccessfulFetch();
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText('3 tarefas encontradas');

    const search = screen.getByLabelText(/buscar tarefa/i);
    await user.type(search, 'proposta');
    expect(screen.getByText('1 tarefa encontrada')).toBeInTheDocument();
    expect(screen.queryByText('revisar relatorio')).not.toBeInTheDocument();

    await user.clear(search);
    await user.type(search, 'nada-combina-com-isso');
    expect(screen.getByText(/nenhuma tarefa encontrada/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /limpar busca e filtros/i }));
    expect(screen.getByText('3 tarefas encontradas')).toBeInTheDocument();
  });

  it('filtra por status e por usuário', async () => {
    mockSuccessfulFetch();
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText('3 tarefas encontradas');

    await user.selectOptions(screen.getByLabelText(/^status$/i), 'pending');
    expect(screen.getByText('2 tarefas encontradas')).toBeInTheDocument();
    expect(screen.queryByText('enviar proposta')).not.toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText(/^usuário$/i), '2');
    expect(screen.getByText('1 tarefa encontrada')).toBeInTheDocument();
    expect(screen.getByText('agendar reuniao')).toBeInTheDocument();
  });

  it('mostra erro com botão de tentar novamente e recupera no retry', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new TypeError('Failed to fetch'))));
    const user = userEvent.setup();
    render(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent(/não foi possível conectar/i);

    mockSuccessfulFetch();
    await user.click(screen.getByRole('button', { name: /tentar novamente/i }));

    expect(await screen.findByText('3 tarefas encontradas')).toBeInTheDocument();
  });
});
