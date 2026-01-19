'use client';

import { useState } from 'react';
import { ArrowUpDown, TrendingDown, TrendingUp, Minus, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { produtos, supermercados, compararPrecos } from '@/data/mock-data';
import { CategoriaEnum } from '@/types/price-tracker';

interface PriceComparisonTableProps {
  categoriaFiltro?: CategoriaEnum;
}

export function PriceComparisonTable({ categoriaFiltro }: PriceComparisonTableProps) {
  const [sortBy, setSortBy] = useState<'nome' | 'economia'>('economia');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const produtosFiltrados = categoriaFiltro
    ? produtos.filter((p) => p.categoria === categoriaFiltro)
    : produtos;

  const comparativos = produtosFiltrados
    .map((p) => compararPrecos(p.id))
    .filter(Boolean)
    .sort((a, b) => {
      if (!a || !b) return 0;
      if (sortBy === 'nome') {
        return sortOrder === 'asc'
          ? a.produto.nome.localeCompare(b.produto.nome)
          : b.produto.nome.localeCompare(a.produto.nome);
      }
      return sortOrder === 'asc'
        ? a.economia - b.economia
        : b.economia - a.economia;
    });

  const toggleSort = (column: 'nome' | 'economia') => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900">
          Comparativo de Preços
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Compare os preços dos produtos entre os supermercados monitorados
        </p>
      </div>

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
                  {sup.nome}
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
                      {comp.economiaPercentual.toFixed(1)}% de diferença
                    </p>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
