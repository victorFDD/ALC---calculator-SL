'use client';

import { useState } from 'react';
import {
  Bell,
  TrendingDown,
  TrendingUp,
  Tag,
  AlertTriangle,
  X,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { TipoAlerta } from '@/types/price-tracker';

interface Alerta {
  id: string;
  tipo: TipoAlerta;
  produto: string;
  supermercado: string;
  mensagem: string;
  valor: number;
  dataHora: Date;
  lido: boolean;
}

const mockAlertas: Alerta[] = [
  {
    id: 'alert-001',
    tipo: TipoAlerta.PRECO_BAIXOU,
    produto: 'Arroz Tipo 1 - 5kg',
    supermercado: 'Supermercado Goiânia',
    mensagem: 'Preço caiu de R$ 27,99 para R$ 24,99',
    valor: -10.71,
    dataHora: new Date('2025-01-19T14:30:00'),
    lido: false,
  },
  {
    id: 'alert-002',
    tipo: TipoAlerta.NOVA_OFERTA,
    produto: 'Frango Congelado - Kg',
    supermercado: 'Atacadão Cerrado',
    mensagem: 'Nova oferta detectada: R$ 11,99/kg',
    valor: 0,
    dataHora: new Date('2025-01-19T14:15:00'),
    lido: false,
  },
  {
    id: 'alert-003',
    tipo: TipoAlerta.PRECO_SUBIU,
    produto: 'Feijão Carioca - 1kg',
    supermercado: 'Hiper Centro Oeste',
    mensagem: 'Preço subiu de R$ 7,49 para R$ 7,99',
    valor: 6.68,
    dataHora: new Date('2025-01-19T13:45:00'),
    lido: true,
  },
  {
    id: 'alert-004',
    tipo: TipoAlerta.VARIACAO_SIGNIFICATIVA,
    produto: 'Leite Integral - 1L',
    supermercado: 'Hiper Centro Oeste',
    mensagem: 'Variação de 15% em relação ao concorrente',
    valor: 15,
    dataHora: new Date('2025-01-19T12:00:00'),
    lido: true,
  },
];

export function AlertsPanel() {
  const [alertas, setAlertas] = useState<Alerta[]>(mockAlertas);
  const [filtro, setFiltro] = useState<'todos' | 'nao_lidos'>('todos');

  const alertasFiltrados = filtro === 'nao_lidos'
    ? alertas.filter((a) => !a.lido)
    : alertas;

  const naoLidos = alertas.filter((a) => !a.lido).length;

  const getAlertIcon = (tipo: TipoAlerta) => {
    switch (tipo) {
      case TipoAlerta.PRECO_BAIXOU:
        return <TrendingDown className="w-5 h-5 text-green-500" />;
      case TipoAlerta.PRECO_SUBIU:
        return <TrendingUp className="w-5 h-5 text-red-500" />;
      case TipoAlerta.NOVA_OFERTA:
        return <Tag className="w-5 h-5 text-orange-500" />;
      case TipoAlerta.VARIACAO_SIGNIFICATIVA:
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getAlertBg = (tipo: TipoAlerta, lido: boolean) => {
    if (lido) return 'bg-gray-50';
    switch (tipo) {
      case TipoAlerta.PRECO_BAIXOU:
        return 'bg-green-50';
      case TipoAlerta.PRECO_SUBIU:
        return 'bg-red-50';
      case TipoAlerta.NOVA_OFERTA:
        return 'bg-orange-50';
      case TipoAlerta.VARIACAO_SIGNIFICATIVA:
        return 'bg-yellow-50';
    }
  };

  const marcarComoLido = (id: string) => {
    setAlertas(
      alertas.map((a) => (a.id === id ? { ...a, lido: true } : a))
    );
  };

  const removerAlerta = (id: string) => {
    setAlertas(alertas.filter((a) => a.id !== id));
  };

  const marcarTodosComoLidos = () => {
    setAlertas(alertas.map((a) => ({ ...a, lido: true })));
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);

    if (hours > 0) return `há ${hours}h`;
    if (minutes > 0) return `há ${minutes}min`;
    return 'agora';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">
              Alertas de Preço
            </h3>
            {naoLidos > 0 && (
              <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
                {naoLidos}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFiltro(filtro === 'todos' ? 'nao_lidos' : 'todos')}
              className={cn(
                'px-3 py-1.5 text-sm rounded-lg transition-colors',
                filtro === 'nao_lidos'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              {filtro === 'todos' ? 'Mostrar não lidos' : 'Mostrar todos'}
            </button>
            {naoLidos > 0 && (
              <button
                onClick={marcarTodosComoLidos}
                className="px-3 py-1.5 text-sm bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Marcar todos como lidos
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
        {alertasFiltrados.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>Nenhum alerta para exibir</p>
          </div>
        ) : (
          alertasFiltrados.map((alerta) => (
            <div
              key={alerta.id}
              className={cn(
                'p-4 hover:bg-gray-50 transition-colors',
                getAlertBg(alerta.tipo, alerta.lido),
                !alerta.lido && 'border-l-4 border-emerald-500'
              )}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">{getAlertIcon(alerta.tipo)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-900">{alerta.produto}</p>
                    <span className="text-xs text-gray-500">
                      {formatTimeAgo(alerta.dataHora)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-0.5">
                    {alerta.mensagem}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {alerta.supermercado}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {!alerta.lido && (
                    <button
                      onClick={() => marcarComoLido(alerta.id)}
                      className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      title="Marcar como lido"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => removerAlerta(alerta.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Remover alerta"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
