# Public API Dashboard — React + TypeScript

[![CI](https://github.com/IranVilacas/public-api-dashboard-react/actions/workflows/ci.yml/badge.svg)](https://github.com/IranVilacas/public-api-dashboard-react/actions/workflows/ci.yml)

Dashboard que consome a API pública e gratuita [JSONPlaceholder](https://jsonplaceholder.typicode.com)
(**sem chave de API nem cadastro**) e exibe usuários, posts e tarefas com busca, filtros,
ordenação e os estados de carregamento, erro e vazio que uma interface real precisa tratar.

> 🇬🇧 [English version below](#english)

## Funcionalidades

- **Consumo de API pública sem chave** — `GET /users`, `/posts` e `/todos` em paralelo (`Promise.all`), com `AbortController` para cancelar requisições ao desmontar o componente ou tentar de novo.
- **Cartões de resumo** — total de usuários, posts e tarefas, percentual de conclusão e barra de progresso acessível (`role="progressbar"`).
- **Busca tolerante** — por título da tarefa, nome ou e-mail do usuário, ignorando acentos e maiúsculas ("relatorio" encontra "relatório").
- **Filtros combináveis** — status (todas / concluídas / pendentes) e usuário, com botão para limpar.
- **Ordenação** — por ID ou título, crescente ou decrescente, sem mutar os dados originais.
- **Estados completos da UI** — carregando (spinner + skeleton), erro com mensagem amigável e **"Tentar novamente"**, vazio com ação para limpar filtros, e sucesso.
- **Paginação simples** — 20 tarefas por vez, com botão "Mostrar mais" e contagem de resultados anunciada (`aria-live`).
- **Acessibilidade e tema** — labels em todos os campos, foco visível, `prefers-reduced-motion` e modo escuro automático (`prefers-color-scheme`).

## Stack

| Camada | Tecnologia |
|---|---|
| UI | React 19 + TypeScript (strict) |
| Build/dev | Vite 6 |
| Testes | Vitest + Testing Library + jsdom |
| CI | GitHub Actions (typecheck → testes → build) |

## Como rodar

Pré-requisito: Node.js 20+.

```bash
npm install     # instala as dependências
npm run dev     # ambiente de desenvolvimento (http://localhost:5173)
npm test        # roda os testes uma vez
npm run build   # typecheck + build de produção em dist/
npm run preview # serve o build de produção localmente
```

Não é necessário nenhum arquivo `.env`: a JSONPlaceholder é pública e não usa chave.

## Estrutura

```
src/
├── api/
│   ├── jsonPlaceholder.ts        # fetch tipado, erros amigáveis, AbortSignal
│   └── jsonPlaceholder.test.ts   # sucesso, erro HTTP, sem conexão, abort
├── components/
│   ├── Filters.tsx               # busca + status + usuário + ordenação
│   ├── StatsCards.tsx            # cartões de resumo + barra de progresso
│   ├── StateViews.tsx            # carregando / erro / vazio
│   └── TodoList.tsx              # lista de tarefas com badges de status
├── hooks/
│   └── useDashboardData.ts       # estado loading | error | success + retry
├── lib/
│   ├── filtering.ts              # busca/filtros/ordenação/estatísticas (funções puras)
│   └── filtering.test.ts
├── App.tsx                       # composição da tela
├── App.test.tsx                  # fluxo completo com fetch mockado
└── types.ts                      # User, Post, Todo, filtros
```

## Decisões técnicas

- **Lógica fora dos componentes**: busca, filtros e estatísticas são funções puras em `src/lib/filtering.ts`, testáveis sem renderizar nada.
- **Estado discriminado**: o hook retorna `loading | error | success`, então a UI nunca mostra "erro e dados" ao mesmo tempo e o TypeScript garante o tratamento de cada caso.
- **Erros traduzidos para o usuário**: falha de rede e status HTTP viram mensagens claras em português; `AbortError` é ignorado (não é erro para quem usa).
- **Testes sem rede**: `fetch` é mockado com `vi.stubGlobal`, então a suíte roda offline e rápido, inclusive no CI.

## Testes

```bash
npm test
```

A suíte cobre: normalização/busca com acentos, filtros combinados, ordenações, estatísticas
(inclusive divisão por zero), a camada de API (sucesso, erro 500, sem conexão, cancelamento) e o
fluxo da tela (carregando → dados, buscar, filtrar, estado vazio, erro → tentar novamente).

## Licença

MIT — veja [LICENSE](LICENSE).

---

## English

A dashboard that consumes the free public [JSONPlaceholder](https://jsonplaceholder.typicode.com)
API (**no API key or sign-up required**) and displays users, posts and to-dos with search,
filters, sorting, and the loading / error / empty states a real interface has to handle.

### Features

- **Keyless public API consumption** — `GET /users`, `/posts` and `/todos` in parallel (`Promise.all`), with `AbortController` cancelling requests on unmount or retry.
- **Summary cards** — totals for users, posts and to-dos, completion percentage and an accessible progress bar (`role="progressbar"`).
- **Forgiving search** — by to-do title, user name or e-mail, ignoring accents and case.
- **Composable filters** — status (all / completed / pending) and user, with a clear-filters action.
- **Sorting** — by ID or title, ascending or descending, without mutating the original data.
- **Complete UI states** — loading (spinner + skeleton), error with a friendly message and **retry**, empty state with a clear-filters action, and success.
- **Simple pagination** — 20 to-dos at a time with a "show more" button and an `aria-live` result count.
- **Accessibility & theming** — labelled fields, visible focus, `prefers-reduced-motion`, and automatic dark mode (`prefers-color-scheme`).

### Stack

React 19 · TypeScript (strict) · Vite 6 · Vitest + Testing Library · GitHub Actions CI
(typecheck → tests → build).

### Getting started

Requires Node.js 20+. No `.env` file is needed — JSONPlaceholder is public and keyless.

```bash
npm install     # install dependencies
npm run dev     # dev server (http://localhost:5173)
npm test        # run the test suite once
npm run build   # typecheck + production build into dist/
npm run preview # serve the production build locally
```

### Technical decisions

- **Logic outside components**: search, filters and stats are pure functions in `src/lib/filtering.ts`, testable without rendering.
- **Discriminated state**: the hook returns `loading | error | success`, so the UI can never show "error and data" at once and TypeScript enforces handling every case.
- **User-facing errors**: network failures and HTTP statuses become clear messages; `AbortError` is ignored (it is not an error for the user).
- **Offline tests**: `fetch` is mocked with `vi.stubGlobal`, so the suite runs fast and offline, including in CI.

### License

MIT — see [LICENSE](LICENSE).

---
<!-- marca-iran-vilacas -->
### ✦ Marca do autor

<p align="center"><img src="https://raw.githubusercontent.com/IranVilacas/IranVilacas/main/assets/marca-iran.jpg" alt="Marca de Iran Vilacas" width="420"></p>

**Iran Vilacas** — Analista de Desenvolvimento Jr. | Sistemas de Informação  
[GitHub](https://github.com/IranVilacas) · [LinkedIn](https://www.linkedin.com/in/iran-vilacas-0ba99320a/) · Rio das Ostras/RJ, Brasil

> Construído com curiosidade, código e persistência. — **Iran Vilacas**
