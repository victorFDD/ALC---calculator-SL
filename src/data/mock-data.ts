import {
  Supermercado,
  Produto,
  RegistroPreco,
  CategoriaEnum,
  FonteColeta,
  DashboardStats,
  TendenciaPreco,
} from '@/types/price-tracker';

// Supermercados de Goiás (exemplos fictícios baseados em redes reais)
export const supermercados: Supermercado[] = [
  {
    id: 'sup-001',
    nome: 'Supermercado Goiânia',
    cidade: 'Goiânia',
    estado: 'GO',
    logo: '/logos/supermercado-goiania.png',
    redesSociais: {
      instagram: '@supermercadogoiania',
      facebook: 'supermercadogoiania',
      site: 'https://supermercadogoiania.com.br',
    },
    ativo: true,
    dataCadastro: new Date('2024-01-15'),
  },
  {
    id: 'sup-002',
    nome: 'Hiper Centro Oeste',
    cidade: 'Goiânia',
    estado: 'GO',
    logo: '/logos/hiper-centro-oeste.png',
    redesSociais: {
      instagram: '@hipercentrooeste',
      facebook: 'hipercentrooeste',
      site: 'https://hipercentrooeste.com.br',
    },
    ativo: true,
    dataCadastro: new Date('2024-01-15'),
  },
  {
    id: 'sup-003',
    nome: 'Atacadão Cerrado',
    cidade: 'Aparecida de Goiânia',
    estado: 'GO',
    logo: '/logos/atacadao-cerrado.png',
    redesSociais: {
      instagram: '@atacadaocerrado',
      facebook: 'atacadaocerrado',
      site: 'https://atacadaocerrado.com.br',
    },
    ativo: true,
    dataCadastro: new Date('2024-02-01'),
  },
];

// Produtos comuns de supermercado
export const produtos: Produto[] = [
  {
    id: 'prod-001',
    nome: 'Arroz Tipo 1 - 5kg',
    categoria: CategoriaEnum.CEREAIS,
    unidadeMedida: 'pacote',
    palavrasChave: ['arroz', 'grãos', 'básico'],
  },
  {
    id: 'prod-002',
    nome: 'Feijão Carioca - 1kg',
    categoria: CategoriaEnum.CEREAIS,
    unidadeMedida: 'pacote',
    palavrasChave: ['feijão', 'grãos', 'básico'],
  },
  {
    id: 'prod-003',
    nome: 'Óleo de Soja - 900ml',
    categoria: CategoriaEnum.MERCEARIA,
    unidadeMedida: 'garrafa',
    palavrasChave: ['óleo', 'soja', 'cozinha'],
  },
  {
    id: 'prod-004',
    nome: 'Açúcar Cristal - 5kg',
    categoria: CategoriaEnum.MERCEARIA,
    unidadeMedida: 'pacote',
    palavrasChave: ['açúcar', 'doce', 'básico'],
  },
  {
    id: 'prod-005',
    nome: 'Café Torrado e Moído - 500g',
    categoria: CategoriaEnum.MERCEARIA,
    unidadeMedida: 'pacote',
    palavrasChave: ['café', 'bebida', 'torrado'],
  },
  {
    id: 'prod-006',
    nome: 'Leite Integral - 1L',
    categoria: CategoriaEnum.FRIOS,
    unidadeMedida: 'litro',
    palavrasChave: ['leite', 'laticínio', 'integral'],
  },
  {
    id: 'prod-007',
    nome: 'Frango Congelado - Kg',
    categoria: CategoriaEnum.ACOUGUE,
    unidadeMedida: 'kg',
    palavrasChave: ['frango', 'carne', 'proteína'],
  },
  {
    id: 'prod-008',
    nome: 'Carne Bovina Acém - Kg',
    categoria: CategoriaEnum.ACOUGUE,
    unidadeMedida: 'kg',
    palavrasChave: ['carne', 'boi', 'acém'],
  },
  {
    id: 'prod-009',
    nome: 'Cerveja Lata 350ml',
    categoria: CategoriaEnum.BEBIDAS,
    unidadeMedida: 'unidade',
    palavrasChave: ['cerveja', 'bebida', 'álcool'],
  },
  {
    id: 'prod-010',
    nome: 'Refrigerante 2L',
    categoria: CategoriaEnum.BEBIDAS,
    unidadeMedida: 'garrafa',
    palavrasChave: ['refrigerante', 'bebida', 'cola'],
  },
  {
    id: 'prod-011',
    nome: 'Detergente Líquido 500ml',
    categoria: CategoriaEnum.LIMPEZA,
    unidadeMedida: 'frasco',
    palavrasChave: ['detergente', 'limpeza', 'louça'],
  },
  {
    id: 'prod-012',
    nome: 'Sabão em Pó 1kg',
    categoria: CategoriaEnum.LIMPEZA,
    unidadeMedida: 'caixa',
    palavrasChave: ['sabão', 'limpeza', 'roupa'],
  },
  {
    id: 'prod-013',
    nome: 'Papel Higiênico 12 rolos',
    categoria: CategoriaEnum.HIGIENE,
    unidadeMedida: 'pacote',
    palavrasChave: ['papel', 'higiênico', 'banheiro'],
  },
  {
    id: 'prod-014',
    nome: 'Tomate - Kg',
    categoria: CategoriaEnum.HORTIFRUTI,
    unidadeMedida: 'kg',
    palavrasChave: ['tomate', 'verdura', 'salada'],
  },
  {
    id: 'prod-015',
    nome: 'Banana Prata - Kg',
    categoria: CategoriaEnum.HORTIFRUTI,
    unidadeMedida: 'kg',
    palavrasChave: ['banana', 'fruta', 'prata'],
  },
];

// Registros de preços (dados simulados)
export const registrosPrecos: RegistroPreco[] = [
  // Supermercado Goiânia
  {
    id: 'reg-001',
    produtoId: 'prod-001',
    supermercadoId: 'sup-001',
    preco: 27.99,
    precoPromocional: 24.99,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.INSTAGRAM,
    urlOrigem: 'https://instagram.com/p/xxxxx',
    validadeOferta: new Date('2025-01-21'),
  },
  {
    id: 'reg-002',
    produtoId: 'prod-002',
    supermercadoId: 'sup-001',
    preco: 8.99,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.SITE_OFICIAL,
    urlOrigem: 'https://supermercadogoiania.com.br/ofertas',
  },
  {
    id: 'reg-003',
    produtoId: 'prod-003',
    supermercadoId: 'sup-001',
    preco: 7.49,
    precoPromocional: 6.99,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.INSTAGRAM,
    urlOrigem: 'https://instagram.com/p/yyyyy',
    validadeOferta: new Date('2025-01-20'),
  },
  {
    id: 'reg-004',
    produtoId: 'prod-006',
    supermercadoId: 'sup-001',
    preco: 5.99,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.FACEBOOK,
    urlOrigem: 'https://facebook.com/post/xxxxx',
  },
  {
    id: 'reg-005',
    produtoId: 'prod-007',
    supermercadoId: 'sup-001',
    preco: 14.99,
    precoPromocional: 12.99,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.PANFLETO_DIGITAL,
    urlOrigem: 'https://supermercadogoiania.com.br/panfleto',
    validadeOferta: new Date('2025-01-22'),
  },
  // Hiper Centro Oeste
  {
    id: 'reg-006',
    produtoId: 'prod-001',
    supermercadoId: 'sup-002',
    preco: 29.99,
    precoPromocional: 26.99,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.INSTAGRAM,
    urlOrigem: 'https://instagram.com/p/zzzzz',
    validadeOferta: new Date('2025-01-21'),
  },
  {
    id: 'reg-007',
    produtoId: 'prod-002',
    supermercadoId: 'sup-002',
    preco: 7.99,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.SITE_OFICIAL,
    urlOrigem: 'https://hipercentrooeste.com.br/ofertas',
  },
  {
    id: 'reg-008',
    produtoId: 'prod-003',
    supermercadoId: 'sup-002',
    preco: 8.29,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.FACEBOOK,
    urlOrigem: 'https://facebook.com/post/yyyyy',
  },
  {
    id: 'reg-009',
    produtoId: 'prod-006',
    supermercadoId: 'sup-002',
    preco: 5.49,
    precoPromocional: 4.99,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.INSTAGRAM,
    urlOrigem: 'https://instagram.com/p/aaaaa',
    validadeOferta: new Date('2025-01-20'),
  },
  {
    id: 'reg-010',
    produtoId: 'prod-007',
    supermercadoId: 'sup-002',
    preco: 15.99,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.SITE_OFICIAL,
    urlOrigem: 'https://hipercentrooeste.com.br/acougue',
  },
  // Atacadão Cerrado
  {
    id: 'reg-011',
    produtoId: 'prod-001',
    supermercadoId: 'sup-003',
    preco: 25.99,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.SITE_OFICIAL,
    urlOrigem: 'https://atacadaocerrado.com.br/ofertas',
  },
  {
    id: 'reg-012',
    produtoId: 'prod-002',
    supermercadoId: 'sup-003',
    preco: 8.49,
    precoPromocional: 7.49,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.INSTAGRAM,
    urlOrigem: 'https://instagram.com/p/bbbbb',
    validadeOferta: new Date('2025-01-23'),
  },
  {
    id: 'reg-013',
    produtoId: 'prod-003',
    supermercadoId: 'sup-003',
    preco: 6.99,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.PANFLETO_DIGITAL,
    urlOrigem: 'https://atacadaocerrado.com.br/panfleto',
  },
  {
    id: 'reg-014',
    produtoId: 'prod-006',
    supermercadoId: 'sup-003',
    preco: 5.79,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.FACEBOOK,
    urlOrigem: 'https://facebook.com/post/zzzzz',
  },
  {
    id: 'reg-015',
    produtoId: 'prod-007',
    supermercadoId: 'sup-003',
    preco: 13.49,
    precoPromocional: 11.99,
    dataColeta: new Date('2025-01-19'),
    fonte: FonteColeta.INSTAGRAM,
    urlOrigem: 'https://instagram.com/p/ccccc',
    validadeOferta: new Date('2025-01-21'),
  },
];

// Estatísticas do Dashboard
export const dashboardStats: DashboardStats = {
  totalProdutos: 15,
  totalSupermercados: 3,
  coletasHoje: 15,
  alertasAtivos: 5,
  ultimaAtualizacao: new Date('2025-01-19T14:30:00'),
};

// Tendências de preço
export const tendenciasPrecos: TendenciaPreco[] = [
  {
    produto: 'Arroz Tipo 1 - 5kg',
    tendencia: 'baixa',
    variacaoPercentual: -5.2,
    periodo: 'última semana',
  },
  {
    produto: 'Feijão Carioca - 1kg',
    tendencia: 'alta',
    variacaoPercentual: 8.1,
    periodo: 'última semana',
  },
  {
    produto: 'Óleo de Soja - 900ml',
    tendencia: 'estavel',
    variacaoPercentual: 0.5,
    periodo: 'última semana',
  },
  {
    produto: 'Leite Integral - 1L',
    tendencia: 'baixa',
    variacaoPercentual: -3.8,
    periodo: 'última semana',
  },
  {
    produto: 'Frango Congelado - Kg',
    tendencia: 'baixa',
    variacaoPercentual: -7.5,
    periodo: 'última semana',
  },
];

// Função auxiliar para obter preço atual de um produto em um supermercado
export function getPrecoAtual(produtoId: string, supermercadoId: string): RegistroPreco | undefined {
  return registrosPrecos.find(
    (r) => r.produtoId === produtoId && r.supermercadoId === supermercadoId
  );
}

// Função para comparar preços de um produto entre supermercados
export function compararPrecos(produtoId: string) {
  const produto = produtos.find((p) => p.id === produtoId);
  if (!produto) return null;

  const registros = registrosPrecos.filter((r) => r.produtoId === produtoId);
  const precos = registros.map((r) => {
    const sup = supermercados.find((s) => s.id === r.supermercadoId);
    return {
      supermercado: sup!,
      precoAtual: r.precoPromocional || r.preco,
      precoOriginal: r.preco,
      emOferta: !!r.precoPromocional,
      dataColeta: r.dataColeta,
      fonte: r.fonte,
    };
  });

  const valores = precos.map((p) => p.precoAtual);
  const menorPreco = Math.min(...valores);
  const maiorPreco = Math.max(...valores);
  const precoMedio = valores.reduce((a, b) => a + b, 0) / valores.length;

  return {
    produto,
    precos: precos.sort((a, b) => a.precoAtual - b.precoAtual),
    menorPreco,
    maiorPreco,
    precoMedio,
    economia: maiorPreco - menorPreco,
    economiaPercentual: ((maiorPreco - menorPreco) / maiorPreco) * 100,
  };
}

// Função para obter todos os produtos com seus menores preços
export function getProdutosComMenorPreco() {
  return produtos.map((produto) => {
    const comparativo = compararPrecos(produto.id);
    if (!comparativo) return null;

    const melhorOferta = comparativo.precos[0];
    return {
      produto,
      melhorPreco: melhorOferta.precoAtual,
      supermercado: melhorOferta.supermercado.nome,
      emOferta: melhorOferta.emOferta,
      economia: comparativo.economia,
    };
  }).filter(Boolean);
}
