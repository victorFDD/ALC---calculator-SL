import { NextRequest, NextResponse } from 'next/server';
import { supermercados, registrosPrecos } from '@/data/mock-data';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const cidade = searchParams.get('cidade');
    const apenasAtivos = searchParams.get('apenasAtivos') !== 'false';

    let resultado = [...supermercados];

    // Filtros
    if (cidade) {
      resultado = resultado.filter(
        (s) => s.cidade.toLowerCase() === cidade.toLowerCase()
      );
    }

    if (apenasAtivos) {
      resultado = resultado.filter((s) => s.ativo);
    }

    // Adiciona estatísticas de cada supermercado
    const resultadoComStats = resultado.map((sup) => {
      const registros = registrosPrecos.filter((r) => r.supermercadoId === sup.id);
      const ofertas = registros.filter((r) => r.precoPromocional !== undefined);

      return {
        ...sup,
        estatisticas: {
          totalProdutos: registros.length,
          totalOfertas: ofertas.length,
          ultimaAtualizacao: registros.length > 0
            ? new Date(Math.max(...registros.map((r) => r.dataColeta.getTime())))
            : null,
        },
      };
    });

    return NextResponse.json({
      sucesso: true,
      dados: resultadoComStats,
      total: resultadoComStats.length,
    });
  } catch (error) {
    return NextResponse.json(
      {
        sucesso: false,
        erro: 'Erro ao buscar supermercados',
        detalhes: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nome, cidade, estado, logo, redesSociais } = body;

    // Validação básica
    if (!nome || !cidade || !estado) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: 'Campos obrigatórios: nome, cidade, estado',
        },
        { status: 400 }
      );
    }

    // Em produção, aqui seria salvo no banco de dados
    const novoSupermercado = {
      id: `sup-${Date.now()}`,
      nome,
      cidade,
      estado,
      logo,
      redesSociais: redesSociais || {},
      ativo: true,
      dataCadastro: new Date(),
    };

    return NextResponse.json({
      sucesso: true,
      dados: novoSupermercado,
      mensagem: 'Supermercado cadastrado com sucesso',
    });
  } catch (error) {
    return NextResponse.json(
      {
        sucesso: false,
        erro: 'Erro ao cadastrar supermercado',
        detalhes: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    );
  }
}
