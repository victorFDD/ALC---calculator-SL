import { NextRequest, NextResponse } from 'next/server';
import { registrosPrecos, produtos, supermercados } from '@/data/mock-data';
import { FonteColeta } from '@/types/price-tracker';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const produtoId = searchParams.get('produtoId');
    const supermercadoId = searchParams.get('supermercadoId');
    const fonte = searchParams.get('fonte') as FonteColeta | null;
    const apenasOfertas = searchParams.get('apenasOfertas') === 'true';
    const dataInicio = searchParams.get('dataInicio');
    const dataFim = searchParams.get('dataFim');

    let resultado = [...registrosPrecos];

    // Filtros
    if (produtoId) {
      resultado = resultado.filter((r) => r.produtoId === produtoId);
    }

    if (supermercadoId) {
      resultado = resultado.filter((r) => r.supermercadoId === supermercadoId);
    }

    if (fonte) {
      resultado = resultado.filter((r) => r.fonte === fonte);
    }

    if (apenasOfertas) {
      resultado = resultado.filter((r) => r.precoPromocional !== undefined);
    }

    if (dataInicio) {
      const inicio = new Date(dataInicio);
      resultado = resultado.filter((r) => r.dataColeta >= inicio);
    }

    if (dataFim) {
      const fim = new Date(dataFim);
      resultado = resultado.filter((r) => r.dataColeta <= fim);
    }

    // Enriquece os dados com informações de produto e supermercado
    const resultadoEnriquecido = resultado.map((registro) => {
      const produto = produtos.find((p) => p.id === registro.produtoId);
      const supermercado = supermercados.find((s) => s.id === registro.supermercadoId);

      return {
        ...registro,
        produto: produto
          ? { id: produto.id, nome: produto.nome, categoria: produto.categoria }
          : null,
        supermercado: supermercado
          ? { id: supermercado.id, nome: supermercado.nome, cidade: supermercado.cidade }
          : null,
      };
    });

    return NextResponse.json({
      sucesso: true,
      dados: resultadoEnriquecido,
      total: resultadoEnriquecido.length,
    });
  } catch (error) {
    return NextResponse.json(
      {
        sucesso: false,
        erro: 'Erro ao buscar preços',
        detalhes: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      produtoId,
      supermercadoId,
      preco,
      precoPromocional,
      fonte,
      urlOrigem,
      validadeOferta,
      observacoes,
    } = body;

    // Validação básica
    if (!produtoId || !supermercadoId || !preco || !fonte) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: 'Campos obrigatórios: produtoId, supermercadoId, preco, fonte',
        },
        { status: 400 }
      );
    }

    // Verifica se produto existe
    const produto = produtos.find((p) => p.id === produtoId);
    if (!produto) {
      return NextResponse.json(
        { sucesso: false, erro: 'Produto não encontrado' },
        { status: 404 }
      );
    }

    // Verifica se supermercado existe
    const supermercado = supermercados.find((s) => s.id === supermercadoId);
    if (!supermercado) {
      return NextResponse.json(
        { sucesso: false, erro: 'Supermercado não encontrado' },
        { status: 404 }
      );
    }

    // Em produção, aqui seria salvo no banco de dados
    const novoRegistro = {
      id: `reg-${Date.now()}`,
      produtoId,
      supermercadoId,
      preco: parseFloat(preco),
      precoPromocional: precoPromocional ? parseFloat(precoPromocional) : undefined,
      dataColeta: new Date(),
      fonte,
      urlOrigem: urlOrigem || '',
      validadeOferta: validadeOferta ? new Date(validadeOferta) : undefined,
      observacoes,
    };

    return NextResponse.json({
      sucesso: true,
      dados: novoRegistro,
      mensagem: 'Registro de preço criado com sucesso',
    });
  } catch (error) {
    return NextResponse.json(
      {
        sucesso: false,
        erro: 'Erro ao registrar preço',
        detalhes: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    );
  }
}
