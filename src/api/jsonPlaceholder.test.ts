import { afterEach, describe, expect, it, vi } from 'vitest';
import { API_BASE_URL, fetchDashboardData } from './jsonPlaceholder';

function jsonResponse(body: unknown, ok = true, status = 200): Response {
  return {
    ok,
    status,
    json: () => Promise.resolve(body),
  } as Response;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('fetchDashboardData', () => {
  it('busca /users, /posts e /todos em paralelo e combina o resultado', async () => {
    const fetchMock = vi.fn((url: string) => {
      if (url.endsWith('/users')) return Promise.resolve(jsonResponse([{ id: 1, name: 'Leanne' }]));
      if (url.endsWith('/posts')) return Promise.resolve(jsonResponse([{ id: 1, title: 'post' }]));
      if (url.endsWith('/todos'))
        return Promise.resolve(jsonResponse([{ id: 1, title: 'tarefa', completed: false }]));
      return Promise.reject(new Error(`URL inesperada: ${url}`));
    });
    vi.stubGlobal('fetch', fetchMock);

    const data = await fetchDashboardData();

    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
      `${API_BASE_URL}/users`,
      `${API_BASE_URL}/posts`,
      `${API_BASE_URL}/todos`,
    ]);
    expect(data.users).toHaveLength(1);
    expect(data.posts).toHaveLength(1);
    expect(data.todos).toHaveLength(1);
  });

  it('lança erro amigável quando a API responde com status de erro', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(jsonResponse({}, false, 500))));

    await expect(fetchDashboardData()).rejects.toThrow(/erro 500/);
  });

  it('lança erro amigável quando não há conexão', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new TypeError('Failed to fetch'))));

    await expect(fetchDashboardData()).rejects.toThrow(/Não foi possível conectar/);
  });

  it('propaga AbortError sem transformar em erro de conexão', async () => {
    const abortError = new DOMException('Aborted', 'AbortError');
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(abortError)));

    await expect(fetchDashboardData()).rejects.toBe(abortError);
  });
});
