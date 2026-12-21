# W.DEV — pacote limpo do site (pós-auditoria)

Preparado em 21/12/2026 a partir da cópia auditada em `workspace/wdev/site-audit/src-extract/`.
Nada foi publicado e nenhum push foi feito.

## O que é o arquivo `wdev-site-limpo.zip`

É a árvore auditada do site, pronta para abrir no VS Code e para virar um repositório
GitHub **novo**. Ele NÃO contém:

- a pasta `.git` antiga (o histórico tinha `.env`, banco SQLite, `upload/` e
  `tool-results/` versionados — nunca dar push desse histórico);
- `.env`, banco de dados, `upload/`, `tool-results/`, `.zscripts/`;
- documentos internos (`WDEV-*.md`, `PENDENCIAS-PUBLICACAO.md`, `worklog.md`);
- andaimes do GLM sem uso no site (`examples/`, `mini-services/`, `tests/`,
  `download/`, `scripts/`).

O pacote original baixado do GLM e a cópia auditada completa continuam preservados
em `workspace/wdev/site-audit/` caso algo precise ser recuperado.

## Abrir no VS Code

1. Descompacte o ZIP numa pasta sua, por exemplo `Documentos/wdev-site`.
2. No VS Code: **Arquivo → Abrir Pasta** e selecione essa pasta.
3. Abra o terminal integrado (`` Ctrl+` ``) e instale as dependências:
   - com Bun: `bun install`
   - ou com npm: `npm install`
4. Rode localmente: `bun run dev` (ou `npm run dev`) e abra `http://localhost:3000`.
5. Antes de publicar, rode também: `bun run lint`, `bun run typecheck`,
   `bun run build` e `bun audit` (ou `npm audit`) — a auditoria de dependências
   ficou bloqueada no ambiente do Muse e precisa rodar fora dele uma vez.

## Subir para o GitHub (do jeito seguro)

1. Crie um repositório **novo e vazio** no GitHub (sem README, sem .gitignore).
2. Na pasta descompactada, no terminal:
   `git init` → `git add .` → `git commit -m "Site W.DEV pos-auditoria"` →
   `git branch -M main` → `git remote add origin <URL do repo novo>` →
   `git push -u origin main`.
3. Nunca reutilize o `.git` que veio do GLM.

## Bloqueadores antes de publicar (decisões do Will)

- [ ] **WhatsApp:** o número no código ainda é fictício (`...999999999`, ativo).
      Trocar pelo número comercial real e testar todos os botões e o formulário.
      Publicar assim manda dados de leads para um número desconhecido.
- [x] **Preços alinhados em 21/12/2026** à oferta proposta, por decisão do Will:
      landing R$ 597 nos 3 primeiros cases (depois R$ 897–1.497); site
      institucional a partir de R$ 1.497 (até R$ 2.497); projeto personalizado
      sob consulta, a partir de R$ 1.497 após avaliação de escopo. Prazos:
      landing até 10 dias úteis; institucional 10–15 dias úteis, contados após
      entrada e recebimento do material.
- [ ] **Domínio:** o código presume `wdev.com.br`; confirmar/registrar em nome do Will.
- [ ] **Instagram/Termos:** rodapé ainda diz "Instagram — em breve" e
      "Termos de Uso (em breve)"; atualizar ou remover.
- [ ] **Toolium:** confirmar se é projeto do Will e pode ser prova social.
- [ ] Rodar `bun audit`/`npm audit` fora do ambiente do Muse e tratar achados altos/críticos.
- [ ] Testar o formulário completo num celular real até abrir o WhatsApp.

## Verificações já feitas na auditoria

Lint, TypeScript e build de produção passaram após as correções da auditoria
e novamente após o alinhamento de preços/prazos (11 páginas, sem rota `/api`).
Detalhes em `workspace/wdev/site-audit/RELATORIO-AUDITORIA.md`.
