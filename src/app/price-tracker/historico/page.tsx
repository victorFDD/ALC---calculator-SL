'use client';

import { useState, useMemo } from 'react';
import {
  Calendar,
  TrendingUp,
  TrendingDown,
  Minus,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Header } from '@/components/price-tracker/Header';
import { cn } from '@/lib/utils';
import { produtos, supermercados, registrosPrecos } from '@/data/mock-data';

// Simular histórico de preços para os últimos 30 dias
const gerarHistorico = () => {
  const historico: Array<{
    data: Date;
    produtoId: string;
    supermercadoId: string;
    preco: number;
  }> = [];

  const hoje = new Date();

  produtos.slice(0, 5).forEach((produto) => {
    supermercados.forEach((sup) => {
      let precoBase = 10 + Math.random() * 20;

      for (let i = 30; i >= 0; i--) {
        const data = new Date(hoje);
        data.setDate(data.getDate() - i);

        // Variação aleatória de até 10%
        const variacao = (Math.random() - 0.5) * 0.1;
        precoBase = precoBase * (1 + variacao);

        historico.push({
          data,
          produtoId: produto.id,
          supermercadoId: sup.id,
          preco: Math.round(precoBase * 100) / 100,
        });
      }
    });
  });

  return historico;
};

const historicoPrecos = gerarHistorico();

export default function HistoricoPage() {
  const [produtoSelecionado, setProdutoSelecionado] = useState(produtos[0].id);
  const [periodo, setPeriodo] = useState<7 | 15 | 30>(30);

  const dadosFiltrados = useMemo(() => {
    const hoje = new Date();
    const dataInicio = new Date(hoje);
    dataInicio.setDate(dataInicio.getDate() - periodo);

    return historicoPrecos.filter(
      (h) =>
        h.produtoId === produtoSelecionado &&
        h.data >= dataInicio
    );
  }, [produtoSelecionado, periodo]);

  const dadosPorSupermercado = useMemo(() => {
    const grouped: Record<string, { data: Date; preco: number }[]> = {};

    dadosFiltrados.forEach((h) => {
      if (!grouped[h.supermercadoId]) {
        grouped[h.supermercadoId] = [];
      }
      grouped[h.supermercadoId].push({ data: h.data, preco: h.preco });
    });

    return Object.entries(grouped).map(([supId, dados]) => {
      const sup = supermercados.find((s) => s.id === supId);
      const precos = dados.map((d) => d.preco);
      const precoAtual = precos[precos.length - 1];
      const precoInicial = precos[0];
      const variacao = ((precoAtual - precoInicial) / precoInicial) * 100;
      const minimo = Math.min(...precos);
      const maximo = Math.max(...precos);
      const media = precos.reduce((a, b) => a + b, 0) / precos.length;

      return {
        supermercado: sup!,
        dados: dados.sort((a, b) => a.data.getTime() - b.data.getTime()),
        precoAtual,
        precoInicial,
        variacao,
        minimo,
        maximo,
        media,
      };
    });
  }, [dadosFiltrados]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
    });
  };

  const produtoAtual = produtos.find((p) => p.id === produtoSelecionado);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Histórico de Preços
          </h1>
          <p className="text-gray-500 mt-1">
            Acompanhe a evolução dos preços ao longo do tempo
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Produto Selection */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Produto
              </label>
              <select
                value={produtoSelecionado}
                onChange={(e) => setProdutoSelecionado(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                {produtos.slice(0, 5).map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nome}
                  </option>
                ))}
              </select>
            </div>

            {/* Periodo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Período
              </label>
              <div className="flex gap-2">
                {[7, 15, 30].map((p) => (
                  <button
                    key={p}
                    onClick={() => setPeriodo(p as 7 | 15 | 30)}
                    className={cn(
                      'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                      periodo === p
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    )}
                  >
                    {p} dias
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Product Info */}
        {produtoAtual && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              {produtoAtual.nome}
            </h2>
            <p className="text-sm text-gray-500">{produtoAtual.categoria}</p>
          </div>
        )}

        {/* Price Cards by Supermercado */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {dadosPorSupermercado.map(({ supermercado, precoAtual, variacao, minimo, maximo, media }) => (
            <div
              key={supermercado.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">{supermercado.nome}</h3>
                <span
                  className={cn(
                    'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
                    variacao > 0
                      ? 'bg-red-50 text-red-700'
                      : variacao < 0
                      ? 'bg-green-50 text-green-700'
                      : 'bg-gray-50 text-gray-700'
                  )}
                >
                  {variacao > 0 ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : variacao < 0 ? (
                    <TrendingDown className="w-3 h-3" />
                  ) : (
                    <Minus className="w-3 h-3" />
                  )}
                  {variacao > 0 ? '+' : ''}
                  {variacao.toFixed(1)}%
                </span>
              </div>

              <div className="text-3xl font-bold text-gray-900 mb-4">
                {formatCurrency(precoAtual)}
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-gray-50 rounded-lg p-2">
                  <p className="text-xs text-gray-500">Mínimo</p>
                  <p className="text-sm font-semibold text-green-600">
                    {formatCurrency(minimo)}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-2">
                  <p className="text-xs text-gray-500">Média</p>
                  <p className="text-sm font-semibold text-gray-700">
                    {formatCurrency(media)}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-2">
                  <p className="text-xs text-gray-500">Máximo</p>
                  <p className="text-sm font-semibold text-red-600">
                    {formatCurrency(maximo)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Price Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">
              Evolução Diária
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Data
                  </th>
                  {supermercados.map((sup) => (
                    <th
                      key={sup.id}
                      className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      {sup.nome}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(() => {
                  // Agrupar por data
                  const dataGroups: Record<string, Record<string, number>> = {};
                  dadosFiltrados.forEach((h) => {
                    const dataStr = h.data.toISOString().split('T')[0];
                    if (!dataGroups[dataStr]) {
                      dataGroups[dataStr] = {};
                    }
                    dataGroups[dataStr][h.supermercadoId] = h.preco;
                  });

                  const sortedDates = Object.keys(dataGroups).sort().reverse().slice(0, 10);

                  return sortedDates.map((dataStr) => {
                    const data = new Date(dataStr);
                    const precos = dataGroups[dataStr];
                    const valores = Object.values(precos);
                    const menorPreco = Math.min(...valores);

                    return (
                      <tr key={dataStr} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-900">
                              {formatDate(data)}
                            </span>
                          </div>
                        </td>
                        {supermercados.map((sup) => {
                          const preco = precos[sup.id];
                          const isMenorPreco = preco === menorPreco;

                          return (
                            <td key={sup.id} className="px-4 py-3 text-center">
                              {preco !== undefined ? (
                                <span
                                  className={cn(
                                    'inline-block px-2 py-1 rounded',
                                    isMenorPreco
                                      ? 'bg-green-50 text-green-700 font-semibold'
                                      : 'text-gray-700'
                                  )}
                                >
                                  {formatCurrency(preco)}
                                </span>
                              ) : (
                                <span className="text-gray-400">-</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  });
                })()}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Card */}
        <div className="mt-8 bg-blue-50 rounded-xl border border-blue-100 p-6">
          <h3 className="font-semibold text-blue-800 mb-2">
            Sobre o Histórico de Preços
          </h3>
          <p className="text-sm text-blue-700">
            O histórico de preços é atualizado automaticamente a cada coleta de dados.
            Use essas informações para identificar tendências de preços, melhores
            momentos para compra e negociar com fornecedores.
          </p>
        </div>
      </main>
    </div>
  );
}
