import { NextRequest, NextResponse } from 'next/server';
import { scraperService } from '@/services/scraper';
import { priceRecognitionService } from '@/services/price-recognition';
import { supermercados } from '@/data/mock-data';

export async function GET(request: NextRequest) {
  try {
    const status = scraperService.getStatus();
    const fontes = scraperService.listarFontes();

    return NextResponse.json({
      sucesso: true,
      dados: {
        status,
        fontes: fontes.map((f) => ({
          supermercadoId: f.supermercadoId,
          supermercado: supermercados.find((s) => s.id === f.supermercadoId)?.nome,
          fonte: f.fonte,
          url: f.url,
        })),
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        sucesso: false,
        erro: 'Erro ao obter status da coleta',
        detalhes: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { acao, supermercadoId, imagemUrl } = body;

    switch (acao) {
      case 'coletar_todas': {
        // Coleta de todas as fontes configuradas
        const resultados = await scraperService.coletarTodasFontes();

        const resumo = {
          total: resultados.length,
          sucesso: resultados.filter((r) => r.sucesso).length,
          erro: resultados.filter((r) => !r.sucesso).length,
          totalRegistros: resultados.reduce((acc, r) => acc + r.registros.length, 0),
          tempoTotal: resultados.reduce((acc, r) => acc + r.tempoExecucao, 0),
        };

        return NextResponse.json({
          sucesso: true,
          dados: {
            resumo,
            detalhes: resultados.map((r) => ({
              supermercadoId: r.supermercadoId,
              supermercado: supermercados.find((s) => s.id === r.supermercadoId)?.nome,
              fonte: r.fonte,
              sucesso: r.sucesso,
              registrosColetados: r.registros.length,
              tempoExecucao: `${r.tempoExecucao}ms`,
              erros: r.erros,
            })),
          },
          mensagem: `Coleta concluída: ${resumo.sucesso}/${resumo.total} fontes com sucesso`,
        });
      }

      case 'coletar_supermercado': {
        // Coleta de um supermercado específico
        if (!supermercadoId) {
          return NextResponse.json(
            { sucesso: false, erro: 'supermercadoId é obrigatório' },
            { status: 400 }
          );
        }

        const supermercado = supermercados.find((s) => s.id === supermercadoId);
        if (!supermercado) {
          return NextResponse.json(
            { sucesso: false, erro: 'Supermercado não encontrado' },
            { status: 404 }
          );
        }

        const resultados = await scraperService.coletarPorSupermercado(supermercadoId);

        return NextResponse.json({
          sucesso: true,
          dados: {
            supermercado: supermercado.nome,
            resultados: resultados.map((r) => ({
              fonte: r.fonte,
              sucesso: r.sucesso,
              registrosColetados: r.registros.length,
              tempoExecucao: `${r.tempoExecucao}ms`,
              erros: r.erros,
            })),
          },
          mensagem: `Coleta do ${supermercado.nome} concluída`,
        });
      }

      case 'extrair_imagem': {
        // Extração de preços de uma imagem
        if (!imagemUrl) {
          return NextResponse.json(
            { sucesso: false, erro: 'imagemUrl é obrigatório' },
            { status: 400 }
          );
        }

        const resultado = await priceRecognitionService.extrairDaImagem(imagemUrl);

        return NextResponse.json({
          sucesso: resultado.sucesso,
          dados: {
            produtosEncontrados: resultado.produtosEncontrados,
            textoExtraido: resultado.textoCompleto,
            dataExtracao: resultado.dataExtracao,
          },
          mensagem: resultado.sucesso
            ? `${resultado.produtosEncontrados.length} produtos encontrados na imagem`
            : 'Erro ao extrair dados da imagem',
          erros: resultado.erros,
        });
      }

      default:
        return NextResponse.json(
          {
            sucesso: false,
            erro: 'Ação inválida. Ações disponíveis: coletar_todas, coletar_supermercado, extrair_imagem',
          },
          { status: 400 }
        );
    }
  } catch (error) {
    return NextResponse.json(
      {
        sucesso: false,
        erro: 'Erro ao executar coleta',
        detalhes: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    );
  }
}
