---
name: arquitetura-camadas
description: >-
  Regras da arquitetura por camadas da vitrine Soneca da Promoção (React + TypeScript).
  Use esta skill sempre que for criar, mover ou alterar código em src/, adicionar uma
  funcionalidade nova, trocar a fonte de dados (JSON, API do bot, API do Mercado Livre)
  ou revisar se um import respeita as camadas.
---

# Arquitetura por camadas

```text
src/
├── domain/          # Regras de negócio puras. Sem React, sem fetch, sem import.meta.env
├── application/     # Casos de uso: orquestra o domínio e expõe o que a tela precisa
├── infrastructure/  # Detalhes: JSON do catálogo, link de afiliado, variáveis de ambiente
├── presentation/    # React: componentes, hooks, estilos (CSS Modules)
└── main.tsx         # Raiz de composição: liga infraestrutura -> aplicação -> tela
```

## Direção das dependências (obrigatória)

```text
presentation ──> application ──> domain <── infrastructure
                       main.tsx conhece todas e faz a ligação
```

| Camada | Pode importar | Nunca importa |
| :--- | :--- | :--- |
| `domain` | só `domain` | React, `application`, `infrastructure`, `presentation` |
| `application` | `domain` | React, `infrastructure`, `presentation` |
| `infrastructure` | `domain` | `application`, `presentation` |
| `presentation` | `application` (pelo `src/application/index.ts`) | `domain` direto, `infrastructure` |

- A tela recebe dependências por **contexto** (`presentation/contexto/Dependencias.tsx`),
  montado em `main.tsx`. Componentes nunca criam repositórios.
- Repositórios são **interfaces no domínio** (`ProdutoRepository`) e **implementações na
  infraestrutura**. Trocar o JSON por uma API = criar outra implementação e mudar só `main.tsx`.
- Tipos ou constantes do domínio que a tela precisa são reexportados por `application/index.ts`.

## Convenções

- Nomes em português, como no repositório `botTelegram`.
- Imports relativos **com extensão** (`./curadoria.ts`): o script `npm run curadoria` roda
  arquivos do domínio direto no Node 24.
- Só sintaxe TypeScript "apagável" (`erasableSyntaxOnly`): nada de `enum`, `namespace`
  ou propriedades no construtor.
- Funções puras e fábricas (`criarServicoVitrine(repo)`) em vez de classes com estado.
- Teste ao lado do arquivo: `curadoria.ts` -> `curadoria.test.ts`.

## Checklist ao adicionar uma funcionalidade

1. A regra é de negócio? Comece no `domain` com teste.
2. Exponha pelo caso de uso em `application` e reexporte em `application/index.ts`.
3. Se precisar de dados externos, crie a implementação em `infrastructure`.
4. Ligue tudo em `main.tsx` e consuma na tela via hook (`presentation/hooks`).

## Validação

```bash
npm run typecheck   # tipos
npm test            # testes de domínio, aplicação e infraestrutura
npm run build       # build de produção
```

Para conferir as camadas, nenhuma destas buscas deve retornar resultado:

```powershell
Select-String -Path src/domain/**/*.ts -Pattern "from 'react'|infrastructure|application|presentation"
Select-String -Path src/presentation/**/*.tsx -Pattern "infrastructure|/domain/"
```
