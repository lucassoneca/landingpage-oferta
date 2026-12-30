---
name: design-soneca
description: >-
  Sistema de design da marca Soneca da Promoção (tema noturno, mascote dormindo, neon ciano e
  amarelo de promoção). Use esta skill ao criar ou alterar qualquer tela, componente, cor,
  tipografia, ícone ou animação da vitrine, para manter a identidade visual e a acessibilidade.
---

# Design: Soneca da Promoção

A identidade vem da foto do grupo no Telegram (`public/soneca.jpg`): céu noturno azul-roxo,
mascote dormindo abraçado a uma caixa, títulos arredondados e etiquetas amarelas/laranja de oferta.
A ideia central é: **"enquanto você dorme, eu caço as ofertas"**.

## Tokens (`src/presentation/estilos/tokens.css`)

| Uso | Token | Valor |
| :--- | :--- | :--- |
| Fundo da página | `--noite-900` | `#0c0a26` |
| Superfície de cartão | `--noite-800` | `#151239` |
| Texto principal / secundário | `--texto` / `--texto-mudo` | `#f5f3ff` / `#b9b4e0` |
| Ação principal (comprar), desconto | `--amarelo` | `#ffd93b` com texto `--noite-900` |
| Destaque, foco, rótulos | `--ciano` | `#3fd8ff` |
| Brilho de fundo | `--roxo` | `#7b5cff` |
| Telegram | `--telegram` | `#2aabee` com texto escuro |

- Nunca use cor solta no CSS de componente: use os tokens.
- Títulos: **Fredoka** (`--fonte-titulo`), arredondada como o logo. Texto: **Inter** (`--fonte-texto`).
- Raios: `--raio-p` 10px, `--raio-m` 16px, `--raio-g` 24px. Cartões usam `--raio-g`.

## Componentes e padrões

- Botões globais em `base.css`: `.botao` + `--primario` (amarelo, só para "Ver no Mercado Livre" e
  a ação principal da seção), `--telegram`, `--fantasma`, `--pequeno`, `--bloco`.
- Seções: `.secao-olho` (rótulo ciano em caixa alta), `.secao-titulo`, `.secao-descricao`.
- Estilo de componente em **CSS Modules** ao lado do `.tsx` (`CartaoProduto.module.css`).
- Ícones: `lucide-react`, sempre com `aria-hidden` quando decorativos.
- Produto sem foto mostra `IlustracaoCategoria` (gradiente + ícone da categoria + "Zz").
- O tom do texto é próximo e honesto, em primeira pessoa ("eu escolho", "eu compraria").

## Acessibilidade (obrigatório)

- Contraste mínimo de 4,5:1 para texto. O amarelo só leva texto escuro, nunca branco.
- `:focus-visible` com contorno ciano já está global: não remova `outline`.
- Animações respeitam `prefers-reduced-motion` (regra global em `base.css`).
- Links externos de compra: `target="_blank" rel="sponsored noopener noreferrer"`.
- Filtros usam `<button aria-pressed>` e a contagem de resultados fica em `aria-live="polite"`.
- Toda imagem informativa tem `alt`. Imagens decorativas usam `alt=""`.

## Validação visual

1. `npm run dev` e abra http://localhost:5173.
2. Confira em 375px (celular), 768px e 1280px: nada de rolagem horizontal e o cabeçalho cabe numa linha.
3. Navegue só com Tab: todo item clicável precisa mostrar o foco.
