// Relatório da curadoria: mostra quais produtos do catálogo aparecem no site e por quê.
// Uso: npm run curadoria  (roda direto no Node 24, sem compilar)
import { readFileSync } from 'node:fs';
import { avaliarProduto, CRITERIOS_CURADORIA } from '../src/domain/produto/curadoria.ts';
import { mapearCatalogo } from '../src/infrastructure/catalogo/mapearProduto.ts';

const caminho = new URL('../src/infrastructure/catalogo/produtos.json', import.meta.url);

try {
  const produtos = mapearCatalogo(JSON.parse(readFileSync(caminho, 'utf8')), (url) => url);
  const { avaliacaoMinima, avaliacoesMinimas, precoMaximo } = CRITERIOS_CURADORIA;
  console.log(`Critérios: nota >= ${avaliacaoMinima}, >= ${avaliacoesMinimas} avaliações, até R$ ${precoMaximo}\n`);

  let reprovados = 0;
  for (const produto of produtos) {
    const { aprovado, reprovacoes } = avaliarProduto(produto);
    const marcaExemplo = produto.exemplo ? ' (exemplo)' : '';
    console.log(`${aprovado ? '✅' : '❌'} ${produto.titulo}${marcaExemplo}`);
    for (const motivo of reprovacoes) console.log(`   - ${motivo}`);
    if (!aprovado) reprovados++;
  }

  const exemplos = produtos.filter((produto) => produto.exemplo).length;
  console.log(`\n${produtos.length - reprovados} aprovado(s), ${reprovados} reprovado(s).`);
  if (exemplos > 0) console.log(`⚠️  ${exemplos} produto(s) de exemplo: troque pelos seus links de afiliado.`);
  process.exitCode = reprovados > 0 ? 1 : 0;
} catch (erro) {
  console.error(`❌ ${erro instanceof Error ? erro.message : String(erro)}`);
  process.exitCode = 1;
}
