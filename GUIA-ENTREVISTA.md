# Guia de entrevista — Public API Dashboard (React + TypeScript)

Como explicar este projeto em uma entrevista, em 30 segundos:

> "É um dashboard em React com TypeScript que consome a API pública JSONPlaceholder, sem chave.
> Ele busca usuários, posts e tarefas em paralelo, mostra cartões de resumo e uma lista com
> busca, filtros por status e usuário e ordenação. Tratei os quatro estados da tela —
> carregando, erro com tentar novamente, vazio e sucesso — e cobri a lógica e a tela com
> testes em Vitest e Testing Library, rodando no GitHub Actions a cada push."

## Perguntas prováveis e respostas curtas

**Como você consome a API?**
Um módulo `src/api/jsonPlaceholder.ts` com `fetch` tipado. As três chamadas rodam em paralelo
com `Promise.all`, e um `AbortController` cancela a requisição se o componente desmontar ou se
o usuário clicar em "tentar novamente", evitando atualizar estado de componente desmontado.

**Como trata erros?**
Diferencio três casos: sem conexão (o `fetch` rejeita), erro HTTP (`response.ok` falso, uso o
status na mensagem) e cancelamento (`AbortError`, que ignoro porque não é erro para o usuário).
Cada um vira uma mensagem clara na tela, com botão de retry.

**Onde fica a lógica de busca e filtros?**
Em funções puras em `src/lib/filtering.ts`, fora dos componentes. Isso deixa a lógica fácil de
testar isolada e os componentes só cuidam de exibir. A busca normaliza acentos com
`normalize('NFD')` + remoção dos diacríticos, então "relatorio" encontra "relatório".

**Como você modelou o estado de carregamento?**
Com um tipo discriminado: `loading | error | success`. O TypeScript obriga a tratar cada caso
e impede estados impossíveis, como mostrar erro e dados ao mesmo tempo.

**Como são os testes?**
Três níveis: unitários das funções puras (filtros, ordenação, estatísticas), da camada de API
com `fetch` mockado (sucesso, erro 500, sem conexão, abort) e de integração da tela com
Testing Library (carregando → dados, buscar, filtrar, vazio, erro → retry). Nenhum teste usa
rede de verdade, então roda rápido e offline.

**E o CI?**
GitHub Actions a cada push/PR na `main`: `npm ci`, typecheck, testes e build. Se algo quebra,
o badge do README fica vermelho.

**O que você faria a seguir?**
Cache com React Query (ou SWR) para não refazer fetch a cada montagem, paginação no servidor
se a API suportasse, e uma página de detalhes por usuário com roteamento.
