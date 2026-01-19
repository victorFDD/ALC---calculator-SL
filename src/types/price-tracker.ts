// Tipos para o Sistema de Rastreamento de Preços de Supermercados - Goiás

export interface Supermercado {
  id: string;
  nome: string;
  cidade: string;
  estado: string;
  logo?: string;
  redesSociais: {
    instagram?: string;
    facebook?: string;
    site?: string;
  };
  ativo: boolean;
  dataCadastro: Date;
}

export interface Produto {
  id: string;
  nome: string;
  categoria: CategoriaEnum;
  unidadeMedida: string;
  codigoBarras?: string;
  imagemUrl?: string;
  palavrasChave: string[];
}

export interface RegistroPreco {
  id: string;
  produtoId: string;
  supermercadoId: string;
  preco: number;
  precoPromocional?: number;
  dataColeta: Date;
  fonte: FonteColeta;
  urlOrigem: string;
  imagemOferta?: string;
  validadeOferta?: Date;
  observacoes?: string;
}

export interface ComparativoPreco {
  produto: Produto;
  precos: {
    supermercado: Supermercado;
    precoAtual: number;
    precoAnterior?: number;
    variacao?: number;
    dataColeta: Date;
  }[];
  menorPreco: number;
  maiorPreco: number;
  precoMedio: number;
  economia: number;
}

export interface HistoricoPreco {
  produtoId: string;
  supermercadoId: string;
  registros: {
    data: Date;
    preco: number;
  }[];
}

export interface AlertaPreco {
  id: string;
  produtoId: string;
  tipoAlerta: TipoAlerta;
  condicao: {
    operador: 'menor_que' | 'maior_que' | 'variacao_percentual';
    valor: number;
  };
  ativo: boolean;
  ultimoDisparo?: Date;
  notificacoes: {
    email?: boolean;
    whatsapp?: boolean;
    dashboard?: boolean;
  };
}

export interface ColetaAgendada {
  id: string;
  supermercadoId: string;
  fonte: FonteColeta;
  url: string;
  horario: string; // Cron expression
  ultimaExecucao?: Date;
  proximaExecucao: Date;
  status: StatusColeta;
  erros?: string[];
}

export interface RelatorioComparativo {
  id: string;
  dataGeracao: Date;
  periodo: {
    inicio: Date;
    fim: Date;
  };
  supermercadosAnalisados: string[];
  totalProdutos: number;
  totalRegistros: number;
  resumo: {
    supermercadoMaisBarato: string;
    economiaTotal: number;
    produtosComMaiorVariacao: string[];
  };
}

// Enums
export enum CategoriaEnum {
  ACOUGUE = 'Açougue',
  BEBIDAS = 'Bebidas',
  CEREAIS = 'Cereais e Grãos',
  CONGELADOS = 'Congelados',
  FRIOS = 'Frios e Laticínios',
  HIGIENE = 'Higiene e Beleza',
  HORTIFRUTI = 'Hortifruti',
  LIMPEZA = 'Limpeza',
  MERCEARIA = 'Mercearia',
  PADARIA = 'Padaria',
  PEIXARIA = 'Peixaria',
  PET_SHOP = 'Pet Shop',
  OUTROS = 'Outros',
}

export enum FonteColeta {
  INSTAGRAM = 'Instagram',
  FACEBOOK = 'Facebook',
  SITE_OFICIAL = 'Site Oficial',
  PANFLETO_DIGITAL = 'Panfleto Digital',
  MANUAL = 'Manual',
}

export enum TipoAlerta {
  PRECO_BAIXOU = 'Preço Baixou',
  PRECO_SUBIU = 'Preço Subiu',
  NOVA_OFERTA = 'Nova Oferta',
  VARIACAO_SIGNIFICATIVA = 'Variação Significativa',
}

export enum StatusColeta {
  AGENDADA = 'Agendada',
  EM_EXECUCAO = 'Em Execução',
  CONCLUIDA = 'Concluída',
  ERRO = 'Erro',
  PAUSADA = 'Pausada',
}

// Tipos para filtros e buscas
export interface FiltroProdutos {
  categoria?: CategoriaEnum;
  busca?: string;
  supermercadoId?: string;
  precoMin?: number;
  precoMax?: number;
  apenasOfertas?: boolean;
}

export interface FiltroComparativo {
  produtoIds?: string[];
  supermercadoIds?: string[];
  periodo?: {
    inicio: Date;
    fim: Date;
  };
  ordenarPor?: 'preco' | 'variacao' | 'nome';
  ordem?: 'asc' | 'desc';
}

// Tipos para o Dashboard
export interface DashboardStats {
  totalProdutos: number;
  totalSupermercados: number;
  coletasHoje: number;
  alertasAtivos: number;
  ultimaAtualizacao: Date;
}

export interface TendenciaPreco {
  produto: string;
  tendencia: 'alta' | 'baixa' | 'estavel';
  variacaoPercentual: number;
  periodo: string;
}
