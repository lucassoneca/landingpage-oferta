# 🌙 Soneca da Promoção — Vitrine de Tecnologia Barata

Vitrine de ofertas selecionadas do **Mercado Livre** focada em **tecnologia barata e boa de verdade**, integrada ao grupo do Telegram e compatível com a mesma tag de afiliado usada no [`botTelegram`](https://github.com/lucassoneca/botTelegram).

## ✨ O que já vem pronto

- **Curadoria automática no domínio:** só aparecem na vitrine produtos com nota ≥ 4,5, mínimo de 100 avaliações, preço até R$ 500, vendedor confiável (loja oficial, MercadoLíder ou reputação verde) e motivo da indicação escrito à mão.
- **Busca, filtro por categoria e ordenação:** mais recomendados (qualidade pesa mais que desconto), maior desconto e menor preço.
- **Links de afiliado:** mantém links curtos do Mercado Livre (`mercadolivre.com/sec/...` e `meli.la/...`) intactos e anexa automaticamente `VITE_ML_AFFILIATE_TAG` em links comuns do ML.
- **Identidade visual Soneca da Promoção:** tema noturno, mascote do grupo, fontes Fredoka + Inter, responsivo e acessível.
- **Skills do projeto em `.agents/skills/`:** guias versionados para manter arquitetura, design e curadoria consistentes.

## 🧱 Arquitetura por camadas

```text
src/
├── domain/          # Regras puras (Produto, cálculo de desconto, critérios de curadoria, interface do repositório)
├── application/     # Casos de uso (carregar vitrine curada, filtrar, ordenar, contar categorias)
├── infrastructure/  # Catálogo JSON, mapeamento/validação, link de afiliado, leitura do .env
├── presentation/    # Interface React + TypeScript + CSS Modules
└── main.tsx         # Raiz de composição (injeta dependências na tela)
```

Dependências sempre apontam para dentro (`presentation -> application -> domain <- infrastructure`). Para trocar o `produtos.json` por uma API do seu `botTelegram` ou da API oficial do Mercado Livre no futuro, basta criar outra implementação de `ProdutoRepository` em `src/infrastructure/` e trocar uma linha em `src/main.tsx`.

## 🚀 Como rodar

```bash
npm install
cp .env.example .env
npm run dev
```

Abra `http://localhost:5173`.

### Configuração (`.env`)

```env
VITE_TELEGRAM_URL=https://t.me/SEU_GRUPO
VITE_ML_AFFILIATE_TAG=matt_tool=12345678&matt_word=seu_usuario
```

## 🛍️ Como trocar os exemplos pelos seus produtos

1. Edite `src/infrastructure/catalogo/produtos.json` com seus links de afiliado do Mercado Livre, preços reais e o motivo da sua indicação (remova `"exemplo": true` de cada item real).
2. Rode o verificador de curadoria:

```bash
npm run curadoria
```

Ele mostra cada item aprovado (`✅`) ou reprovado (`❌`) com o motivo exato.

## 🧪 Comandos úteis

| Comando | O que faz |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run curadoria` | Valida todos os produtos do `produtos.json` contra os critérios de qualidade |
| `npm test` | Roda os testes unitários (domínio, aplicação, infraestrutura e catálogo) |
| `npm run typecheck` | Verifica os tipos com TypeScript em modo estrito |
| `npm run build` | Checa tipos e gera o build de produção em `dist/` |
| `npm run preview` | Visualiza localmente o build de produção |

## 🧩 Skills do projeto

- `.agents/skills/arquitetura-camadas/SKILL.md` — regras de dependência e convenções entre camadas.
- `.agents/skills/design-soneca/SKILL.md` — tokens, tipografia, componentes e acessibilidade.
- `.agents/skills/curadoria-produtos/SKILL.md` — fluxo completo para adicionar, atualizar e validar produtos.
