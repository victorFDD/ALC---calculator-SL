'use client';

import { useState, useMemo } from 'react';
import {
  ArrowUpDown,
  TrendingDown,
  TrendingUp,
  Tag,
  BarChart3,
  Table,
  Download,
  Filter,
  Search,
} from 'lucide-react';
import { Header } from '@/components/price-tracker/Header';
import { cn } from '@/lib/utils';
import { produtos, supermercados, compararPrecos } from '@/data/mock-data';
import { CategoriaEnum } from '@/types/price-tracker';

type ViewMode = 'table' | 'cards';
type SortField = 'nome' | 'economia' | 'menorPreco';
type SortOrder = 'asc' | 'desc';

export default function ComparativoPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState<CategoriaEnum | ''>('');
  const [sortField, setSortField] = useState<SortField>('economia');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const comparativos = useMemo(() => {
    let result = produtos
      .map((p) => compararPrecos(p.id))
      .filter((c) => c !== null);

    // Filtro por busca
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter((c) =>
        c!.produto.nome.toLowerCase().includes(query)
      );
    }

    // Filtro por categoria
    if (categoriaFiltro) {
      result = result.filter((c) => c!.produto.categoria === categoriaFiltro);
    }

    // Ordenação
    result.sort((a, b) => {
      if (!a || !b) return 0;
      let comparison = 0;

      switch (sortField) {
        case 'nome':
          comparison = a.produto.nome.localeCompare(b.produto.nome);
          break;
        case 'economia':
          comparison = a.economia - b.economia;
          break;
        case 'menorPreco':
          comparison = a.menorPreco - b.menorPreco;
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [searchQuery, categoriaFiltro, sortField, sortOrder]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const categorias = Object.values(CategoriaEnum);

  const exportarCSV = () => {
    const headers = ['Produto', 'Categoria', ...supermercados.map((s) => s.nome), 'Economia'];
    const rows = comparativos.map((c) => {
      if (!c) return [];
      const precos = supermercados.map((sup) => {
        const p = c.precos.find((pr) => pr.supermercado.id === sup.id);
        return p ? formatCurrency(p.precoAtual) : '-';
      });
      return [c.produto.nome, c.produto.categoria, ...precos, formatCurrency(c.economia)];
    });

    const csv = [headers, ...rows].map((row) => row.join(';')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `comparativo_precos_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Comparativo de Preços
            </h1>
            <p className="text-gray-500 mt-1">
              Compare os preços entre os supermercados monitorados
            </p>
          </div>
          <button
            onClick={exportarCSV}
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Exportar CSV
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar produto..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-gray-100 border-0 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={categoriaFiltro}
                onChange={(e) => setCategoriaFiltro(e.target.value as CategoriaEnum | '')}
                className="px-3 py-2 text-sm bg-gray-100 border-0 rounded-lg focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">Todas as categorias</option>
                {categorias.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('table')}
                className={cn(
                  'p-2 rounded-md transition-colors',
                  viewMode === 'table'
                    ? 'bg-white shadow-sm text-emerald-600'
                    : 'text-gray-500 hover:text-gray-700'
                )}
              >
                <Table className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('cards')}
                className={cn(
                  'p-2 rounded-md transition-colors',
                  viewMode === 'cards'
                    ? 'bg-white shadow-sm text-emerald-600'
                    : 'text-gray-500 hover:text-gray-700'
                )}
              >
                <BarChart3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <p className="text-sm text-gray-500 mb-4">
          {comparativos.length} produto(s) encontrado(s)
        </p>

        {/* Table View */}
        {viewMode === 'table' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                      onClick={() => toggleSort('nome')}
                    >
                      <div className="flex items-center gap-2">
                        Produto
                        <ArrowUpDown className="w-4 h-4" />
                      </div>
                    </th>
                    {supermercados.map((sup) => (
                      <th
                        key={sup.id}
                        className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        <div className="flex flex-col items-center">
                          <span>{sup.nome}</span>
                          <span className="text-xs font-normal text-gray-400">
                            {sup.cidade}
                          </span>
                        </div>
                      </th>
                    ))}
                    <th
                      className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                      onClick={() => toggleSort('economia')}
                    >
                      <div className="flex items-center justify-center gap-2">
                        Economia
                        <ArrowUpDown className="w-4 h-4" />
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {comparativos.map((comp) => {
                    if (!comp) return null;
                    return (
                      <tr key={comp.produto.id} className="hover:bg-gray-50">
                        <td className="px-4 py-4">
                          <div>
                            <p className="font-medium text-gray-900">
                              {comp.produto.nome}
                            </p>
                            <p className="text-xs text-gray-500">
                              {comp.produto.categoria}
                            </p>
                          </div>
                        </td>
                        {supermercados.map((sup) => {
                          const precoInfo = comp.precos.find(
                            (p) => p.supermercado.id === sup.id
                          );
                          const isMenorPreco =
                            precoInfo?.precoAtual === comp.menorPreco;
                          const isMaiorPreco =
                            precoInfo?.precoAtual === comp.maiorPreco;

                          return (
                            <td key={sup.id} className="px-4 py-4 text-center">
                              {precoInfo ? (
                                <div
                                  className={cn(
                                    'inline-flex flex-col items-center px-3 py-1 rounded-lg',
                                    isMenorPreco && 'bg-green-50',
                                    isMaiorPreco && 'bg-red-50'
                                  )}
                                >
                                  <span
                                    className={cn(
                                      'font-semibold',
                                      isMenorPreco && 'text-green-700',
                                      isMaiorPreco && 'text-red-700',
                                      !isMenorPreco && !isMaiorPreco && 'text-gray-900'
                                    )}
                                  >
                                    {formatCurrency(precoInfo.precoAtual)}
                                  </span>
                                  {precoInfo.emOferta && (
                                    <span className="flex items-center gap-1 text-xs text-orange-600 mt-1">
                                      <Tag className="w-3 h-3" />
                                      Oferta
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <span className="text-gray-400">-</span>
                              )}
                            </td>
                          );
                        })}
                        <td className="px-4 py-4 text-center">
                          <div className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-50 rounded-lg">
                            <TrendingDown className="w-4 h-4 text-emerald-600" />
                            <span className="font-semibold text-emerald-700">
                              {formatCurrency(comp.economia)}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {comp.economiaPercentual.toFixed(1)}%
                          </p>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Cards View */}
        {viewMode === 'cards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {comparativos.map((comp) => {
              if (!comp) return null;
              return (
                <div
                  key={comp.produto.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {comp.produto.nome}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {comp.produto.categoria}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-1 bg-emerald-50 rounded-lg">
                      <TrendingDown className="w-3 h-3 text-emerald-600" />
                      <span className="text-sm font-semibold text-emerald-700">
                        {formatCurrency(comp.economia)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {comp.precos.map((p, index) => {
                      const isMenorPreco = p.precoAtual === comp.menorPreco;
                      return (
                        <div
                          key={p.supermercado.id}
                          className={cn(
                            'flex items-center justify-between p-2 rounded-lg',
                            isMenorPreco ? 'bg-green-50' : 'bg-gray-50'
                          )}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={cn(
                                'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
                                isMenorPreco
                                  ? 'bg-green-500 text-white'
                                  : 'bg-gray-300 text-gray-600'
                              )}
                            >
                              {index + 1}
                            </span>
                            <span className="text-sm text-gray-700">
                              {p.supermercado.nome}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span
                              className={cn(
                                'font-semibold',
                                isMenorPreco ? 'text-green-700' : 'text-gray-700'
                              )}
                            >
                              {formatCurrency(p.precoAtual)}
                            </span>
                            {p.emOferta && (
                              <Tag className="w-3 h-3 text-orange-500" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between text-sm text-gray-500">
                    <span>Média: {formatCurrency(comp.precoMedio)}</span>
                    <span>Variação: {comp.economiaPercentual.toFixed(1)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {comparativos.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <Search className="w-12 h-12 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900">
              Nenhum produto encontrado
            </h3>
            <p className="text-gray-500 mt-1">
              Tente ajustar os filtros de busca
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
