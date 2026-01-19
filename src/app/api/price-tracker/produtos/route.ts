import { NextRequest, NextResponse } from 'next/server';
import { produtos, registrosPrecos, supermercados, compararPrecos } from '@/data/mock-data';
import { CategoriaEnum } from '@/types/price-tracker';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoria = searchParams.get('categoria') as CategoriaEnum | null;
    const busca = searchParams.get('busca');
    const comPrecos = searchParams.get('comPrecos') === 'true';

    let resultado = [...produtos];

    // Filtro por categoria
    if (categoria) {
      resultado = resultado.filter((p) => p.categoria === categoria);
    }

    // Filtro por busca
    if (busca) {
      const buscaLower = busca.toLowerCase();
      resultado = resultado.filter(
        (p) =>
          p.nome.toLowerCase().includes(buscaLower) ||
          p.palavrasChave.some((k) => k.toLowerCase().includes(buscaLower))
      );
    }

    // Adiciona informações de preço se solicitado
    if (comPrecos) {
      const produtosComPrecos = resultado.map((produto) => {
        const comparativo = compararPrecos(produto.id);
        return {
          ...produto,
          comparativo: comparativo
            ? {
                menorPreco: comparativo.menorPreco,
                maiorPreco: comparativo.maiorPreco,
                precoMedio: comparativo.precoMedio,
                economia: comparativo.economia,
                precos: comparativo.precos.map((p) => ({
                  supermercado: p.supermercado.nome,
                  preco: p.precoAtual,
                  emOferta: p.emOferta,
                })),
              }
            : null,
        };
      });

      return NextResponse.json({
        sucesso: true,
        dados: produtosComPrecos,
        total: produtosComPrecos.length,
      });
    }

    return NextResponse.json({
      sucesso: true,
      dados: resultado,
      total: resultado.length,
    });
  } catch (error) {
    return NextResponse.json(
      {
        sucesso: false,
        erro: 'Erro ao buscar produtos',
        detalhes: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nome, categoria, unidadeMedida, codigoBarras, palavrasChave } = body;

    // Validação básica
    if (!nome || !categoria || !unidadeMedida) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: 'Campos obrigatórios: nome, categoria, unidadeMedida',
        },
        { status: 400 }
      );
    }

    // Em produção, aqui seria salvo no banco de dados
    const novoProduto = {
      id: `prod-${Date.now()}`,
      nome,
      categoria,
      unidadeMedida,
      codigoBarras,
      palavrasChave: palavrasChave || [],
    };

    return NextResponse.json({
      sucesso: true,
      dados: novoProduto,
      mensagem: 'Produto criado com sucesso',
    });
  } catch (error) {
    return NextResponse.json(
      {
        sucesso: false,
        erro: 'Erro ao criar produto',
        detalhes: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    );
  }
}
