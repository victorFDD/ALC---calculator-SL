/**
 * Serviço de Reconhecimento de Preços em Imagens
 *
 * Este serviço é responsável por extrair informações de preços
 * de imagens de ofertas publicadas nas redes sociais.
 *
 * Utiliza técnicas de OCR (Optical Character Recognition) para
 * identificar produtos e preços em imagens promocionais.
 *
 * NOTA: Em produção, você pode usar:
 * - Google Cloud Vision API
 * - AWS Textract
 * - Azure Computer Vision
 * - Tesseract.js (open source)
 */

export interface ResultadoOCR {
  texto: string;
  confianca: number;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface ProdutoExtraido {
  nome: string;
  preco: number;
  precoPromocional?: number;
  unidade?: string;
  confianca: number;
}

export interface ResultadoExtracao {
  sucesso: boolean;
  imagemUrl: string;
  produtosEncontrados: ProdutoExtraido[];
  textoCompleto: string;
  dataExtracao: Date;
  erros?: string[];
}

// Padrões de regex para identificar preços em textos brasileiros
const REGEX_PRECO = /R\$\s*(\d{1,3}(?:\.\d{3})*(?:,\d{2})?)/gi;
const REGEX_PRECO_SIMPLES = /(\d{1,3}(?:,\d{2}))/g;
const REGEX_UNIDADE = /(kg|un|l|ml|g|pct|cx|dz|und|unidade|litro|kilo|quilo)/gi;

// Palavras-chave comuns em ofertas de supermercado
const PALAVRAS_OFERTA = [
  'oferta',
  'promoção',
  'desconto',
  'economia',
  'aproveite',
  'só hoje',
  'imperdível',
  'preço baixo',
  'super oferta',
  'mega oferta',
];

export class PriceRecognitionService {
  /**
   * Extrai produtos e preços de uma imagem
   *
   * @param imagemUrl URL da imagem para análise
   * @returns Resultado da extração com produtos encontrados
   */
  async extrairDaImagem(imagemUrl: string): Promise<ResultadoExtracao> {
    try {
      // Em produção, aqui seria feita a chamada para o serviço de OCR
      // Por exemplo, com Google Cloud Vision:
      /*
      const vision = require('@google-cloud/vision');
      const client = new vision.ImageAnnotatorClient();
      const [result] = await client.textDetection(imagemUrl);
      const detections = result.textAnnotations;
      const textoCompleto = detections[0]?.description || '';
      */

      // Simulação para demonstração
      const textoSimulado = this.simularOCR(imagemUrl);
      const produtos = this.processarTexto(textoSimulado);

      return {
        sucesso: true,
        imagemUrl,
        produtosEncontrados: produtos,
        textoCompleto: textoSimulado,
        dataExtracao: new Date(),
      };
    } catch (error) {
      return {
        sucesso: false,
        imagemUrl,
        produtosEncontrados: [],
        textoCompleto: '',
        dataExtracao: new Date(),
        erros: [error instanceof Error ? error.message : 'Erro na extração'],
      };
    }
  }

  /**
   * Processa o texto extraído para identificar produtos e preços
   */
  private processarTexto(texto: string): ProdutoExtraido[] {
    const produtos: ProdutoExtraido[] = [];
    const linhas = texto.split('\n');

    for (let i = 0; i < linhas.length; i++) {
      const linha = linhas[i].trim();
      if (!linha) continue;

      // Procura por preços na linha
      const precosEncontrados = linha.match(REGEX_PRECO);
      if (precosEncontrados && precosEncontrados.length > 0) {
        // Tenta identificar o nome do produto (linha anterior ou início da linha atual)
        let nomeProduto = '';

        // Verifica se há texto antes do preço
        const partes = linha.split(/R\$/i);
        if (partes[0].trim()) {
          nomeProduto = partes[0].trim();
        } else if (i > 0 && linhas[i - 1].trim()) {
          nomeProduto = linhas[i - 1].trim();
        }

        if (nomeProduto) {
          const preco = this.parsearPreco(precosEncontrados[0]);
          const precoPromocional =
            precosEncontrados.length > 1
              ? this.parsearPreco(precosEncontrados[1])
              : undefined;

          // Identifica unidade de medida
          const unidadeMatch = linha.match(REGEX_UNIDADE);
          const unidade = unidadeMatch ? unidadeMatch[0].toLowerCase() : undefined;

          produtos.push({
            nome: this.normalizarNomeProduto(nomeProduto),
            preco: precoPromocional || preco,
            precoPromocional: precoPromocional ? preco : undefined,
            unidade,
            confianca: this.calcularConfianca(nomeProduto, preco),
          });
        }
      }
    }

    return produtos;
  }

  /**
   * Converte string de preço para número
   */
  private parsearPreco(precoStr: string): number {
    // Remove "R$" e espaços, substitui vírgula por ponto
    const limpo = precoStr
      .replace(/R\$\s*/gi, '')
      .replace(/\./g, '')
      .replace(',', '.');

    return parseFloat(limpo) || 0;
  }

  /**
   * Normaliza o nome do produto
   */
  private normalizarNomeProduto(nome: string): string {
    return nome
      .replace(/^\d+\s*[-x]\s*/i, '') // Remove quantidades iniciais (ex: "2x", "3-")
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Calcula a confiança da extração
   */
  private calcularConfianca(nome: string, preco: number): number {
    let confianca = 0.5;

    // Aumenta confiança se o nome parece ser um produto válido
    if (nome.length > 3 && nome.length < 100) confianca += 0.1;

    // Aumenta confiança se o preço está em uma faixa razoável
    if (preco > 0.5 && preco < 500) confianca += 0.2;

    // Aumenta confiança se contém unidade de medida comum
    if (REGEX_UNIDADE.test(nome)) confianca += 0.1;

    return Math.min(confianca, 1.0);
  }

  /**
   * Simulação de OCR para demonstração
   */
  private simularOCR(imagemUrl: string): string {
    // Simula textos típicos de ofertas de supermercado
    const ofertas = [
      `SUPER OFERTA DA SEMANA!
       Arroz Tipo 1 Tio João 5kg
       R$ 27,99
       Por apenas R$ 24,99

       Feijão Carioca Kicaldo 1kg
       R$ 8,99

       Óleo de Soja Liza 900ml
       De R$ 7,49 Por R$ 6,49`,

      `OFERTAS IMPERDÍVEIS
       Carne Bovina Acém kg
       R$ 32,99

       Frango Resfriado kg
       R$ 14,99
       Por R$ 12,99

       Leite Integral Piracanjuba 1L
       R$ 5,49`,

      `PROMOÇÃO RELÂMPAGO
       Cerveja Brahma Lata 350ml
       R$ 3,99
       Leve 12 pague 10

       Refrigerante Coca-Cola 2L
       R$ 9,99
       Por R$ 8,49`,
    ];

    // Retorna uma oferta aleatória baseada na URL
    const index = imagemUrl.length % ofertas.length;
    return ofertas[index];
  }

  /**
   * Verifica se uma imagem contém ofertas
   */
  async contemOfertas(imagemUrl: string): Promise<boolean> {
    const resultado = await this.extrairDaImagem(imagemUrl);
    if (!resultado.sucesso) return false;

    // Verifica se o texto contém palavras-chave de oferta
    const textoLower = resultado.textoCompleto.toLowerCase();
    return PALAVRAS_OFERTA.some((palavra) => textoLower.includes(palavra));
  }

  /**
   * Compara preços de produtos similares
   */
  encontrarProdutoSimilar(
    nome: string,
    listaProdutos: { nome: string; id: string }[]
  ): { id: string; nome: string; similaridade: number } | null {
    const nomeLower = nome.toLowerCase();
    let melhorMatch: { id: string; nome: string; similaridade: number } | null = null;

    for (const produto of listaProdutos) {
      const produtoLower = produto.nome.toLowerCase();
      const similaridade = this.calcularSimilaridade(nomeLower, produtoLower);

      if (similaridade > 0.6 && (!melhorMatch || similaridade > melhorMatch.similaridade)) {
        melhorMatch = {
          id: produto.id,
          nome: produto.nome,
          similaridade,
        };
      }
    }

    return melhorMatch;
  }

  /**
   * Calcula similaridade entre duas strings (algoritmo simplificado)
   */
  private calcularSimilaridade(str1: string, str2: string): number {
    const palavras1 = str1.split(/\s+/);
    const palavras2 = str2.split(/\s+/);

    let matches = 0;
    for (const p1 of palavras1) {
      if (p1.length > 2 && palavras2.some((p2) => p2.includes(p1) || p1.includes(p2))) {
        matches++;
      }
    }

    const totalPalavras = Math.max(palavras1.length, palavras2.length);
    return matches / totalPalavras;
  }
}

// Exporta uma instância única do serviço
export const priceRecognitionService = new PriceRecognitionService();
