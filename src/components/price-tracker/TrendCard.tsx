'use client';

import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TendenciaPreco } from '@/types/price-tracker';

interface TrendCardProps {
  tendencias: TendenciaPreco[];
}

export function TrendCard({ tendencias }: TrendCardProps) {
  const getTrendIcon = (tendencia: 'alta' | 'baixa' | 'estavel') => {
    switch (tendencia) {
      case 'alta':
        return <TrendingUp className="w-4 h-4 text-red-500" />;
      case 'baixa':
        return <TrendingDown className="w-4 h-4 text-green-500" />;
      default:
        return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  const getTrendColor = (tendencia: 'alta' | 'baixa' | 'estavel') => {
    switch (tendencia) {
      case 'alta':
        return 'text-red-600 bg-red-50';
      case 'baixa':
        return 'text-green-600 bg-green-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Tendências de Preço
      </h3>
      <p className="text-sm text-gray-500 mb-4">
        Variação dos preços na última semana
      </p>

      <div className="space-y-3">
        {tendencias.map((t, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              {getTrendIcon(t.tendencia)}
              <span className="text-sm font-medium text-gray-700">
                {t.produto}
              </span>
            </div>
            <span
              className={cn(
                'px-2 py-1 rounded-full text-xs font-semibold',
                getTrendColor(t.tendencia)
              )}
            >
              {t.variacaoPercentual > 0 ? '+' : ''}
              {t.variacaoPercentual.toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
