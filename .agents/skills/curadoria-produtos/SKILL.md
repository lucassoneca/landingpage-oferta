---
name: curadoria-produtos
description: >-
  Como adicionar, atualizar ou remover produtos da vitrine Soneca da Promoção e validar se passam
  nos critérios de qualidade ("só bons produtos de tecnologia barata"). Use quando o usuário pedir
  para incluir um produto, trocar link de afiliado, atualizar preços ou mudar os critérios.
---

# Curadoria de produtos

Os produtos ficam em `src/infrastructure/catalogo/produtos.json`. O site **só mostra** produtos
aprovados pela regra de domínio `avaliarProduto` (`src/domain/produto/curadoria.ts`).

## Critérios atuais (`CRITERIOS_CURADORIA`)

| Critério | Valor |
| :--- | :--- |
| Nota mínima | 4,5 |
| Avaliações mínimas | 100 |
| Preço máximo | R$ 500 |
| Vendedor | `loja-oficial`, `mercado-lider` ou `reputacao-verde` |
| Motivo da indicação | pelo menos 30 caracteres, escrito por você |

Mudou um critério? Ele aparece sozinho no site (seção "Como eu escolho" e no topo da página),
porque a tela lê as constantes do domínio.

## Adicionar um produto

1. No Mercado Livre, abra o produto e confira a nota, o número de avaliações e o vendedor.
2. Na barra de afiliados do ML, clique em **Compartilhar** e copie o link (ex.: `https://mercadolivre.com/sec/abc123`).
   Links curtos de afiliado são usados como estão. Links comuns do ML recebem a tag de `VITE_ML_AFFILIATE_TAG`.
3. Clique com o botão direito na foto do produto e copie o endereço da imagem (`https://http2.mlstatic.com/...`).
4. Adicione ao JSON:

```json
{
  "id": "MLB1234567890",
  "titulo": "Nome curto e claro do produto",
  "categoria": "audio",
  "link": "https://mercadolivre.com/sec/abc123",
  "imagem": "https://http2.mlstatic.com/D_NQ_NP_xxx.webp",
  "precoAtual": 129.9,
  "precoOriginal": 199.9,
  "avaliacao": 4.7,
  "totalAvaliacoes": 12000,
  "reputacaoVendedor": "loja-oficial",
  "motivo": "Por que eu compraria: o principal benefício em uma frase honesta.",
  "destaques": ["Até 3 pontos curtos", "Bluetooth 5.3"],
  "selos": ["full", "frete-gratis"],
  "escolhaDoSoneca": false,
  "verificadoEm": "2026-12-30"
}
```

Categorias: `audio`, `perifericos`, `energia`, `casa-inteligente`, `armazenamento`, `vestiveis`.
Remova `"exemplo": true` dos produtos reais. Enquanto houver exemplos, o site mostra um aviso.

## Validar

```bash
npm run curadoria   # lista ✅ aprovados e ❌ reprovados com o motivo
npm test            # falha se o JSON tiver campo inválido ou produto reprovado
```

Os preços mudam no ML: atualize `precoAtual` e `verificadoEm` com frequência.
