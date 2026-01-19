'use client';

import { useState } from 'react';
import {
  Instagram,
  Facebook,
  Globe,
  Clock,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { supermercados } from '@/data/mock-data';
import { FonteColeta } from '@/types/price-tracker';

interface FeedItem {
  id: string;
  supermercadoId: string;
  fonte: FonteColeta;
  status: 'sucesso' | 'pendente' | 'erro';
  ultimaColeta: Date;
  proximaColeta: Date;
  ofertasEncontradas: number;
}

const mockFeeds: FeedItem[] = [
  {
    id: 'feed-001',
    supermercadoId: 'sup-001',
    fonte: FonteColeta.INSTAGRAM,
    status: 'sucesso',
    ultimaColeta: new Date('2025-01-19T14:00:00'),
    proximaColeta: new Date('2025-01-19T20:00:00'),
    ofertasEncontradas: 5,
  },
  {
    id: 'feed-002',
    supermercadoId: 'sup-001',
    fonte: FonteColeta.FACEBOOK,
    status: 'sucesso',
    ultimaColeta: new Date('2025-01-19T13:30:00'),
    proximaColeta: new Date('2025-01-19T19:30:00'),
    ofertasEncontradas: 3,
  },
  {
    id: 'feed-003',
    supermercadoId: 'sup-001',
    fonte: FonteColeta.SITE_OFICIAL,
    status: 'pendente',
    ultimaColeta: new Date('2025-01-19T10:00:00'),
    proximaColeta: new Date('2025-01-19T16:00:00'),
    ofertasEncontradas: 0,
  },
  {
    id: 'feed-004',
    supermercadoId: 'sup-002',
    fonte: FonteColeta.INSTAGRAM,
    status: 'sucesso',
    ultimaColeta: new Date('2025-01-19T14:15:00'),
    proximaColeta: new Date('2025-01-19T20:15:00'),
    ofertasEncontradas: 7,
  },
  {
    id: 'feed-005',
    supermercadoId: 'sup-002',
    fonte: FonteColeta.SITE_OFICIAL,
    status: 'erro',
    ultimaColeta: new Date('2025-01-19T12:00:00'),
    proximaColeta: new Date('2025-01-19T18:00:00'),
    ofertasEncontradas: 0,
  },
  {
    id: 'feed-006',
    supermercadoId: 'sup-003',
    fonte: FonteColeta.INSTAGRAM,
    status: 'sucesso',
    ultimaColeta: new Date('2025-01-19T14:30:00'),
    proximaColeta: new Date('2025-01-19T20:30:00'),
    ofertasEncontradas: 4,
  },
];

export function SocialFeedMonitor() {
  const [feeds] = useState<FeedItem[]>(mockFeeds);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getSourceIcon = (fonte: FonteColeta) => {
    switch (fonte) {
      case FonteColeta.INSTAGRAM:
        return <Instagram className="w-5 h-5 text-pink-500" />;
      case FonteColeta.FACEBOOK:
        return <Facebook className="w-5 h-5 text-blue-600" />;
      default:
        return <Globe className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: 'sucesso' | 'pendente' | 'erro') => {
    switch (status) {
      case 'sucesso':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
            <CheckCircle2 className="w-3 h-3" />
            Atualizado
          </span>
        );
      case 'pendente':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-yellow-50 text-yellow-700">
            <Clock className="w-3 h-3" />
            Pendente
          </span>
        );
      case 'erro':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700">
            <AlertCircle className="w-3 h-3" />
            Erro
          </span>
        );
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  const groupedFeeds = supermercados.map((sup) => ({
    supermercado: sup,
    feeds: feeds.filter((f) => f.supermercadoId === sup.id),
  }));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Monitoramento de Redes Sociais
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Status da coleta de ofertas em tempo real
          </p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors"
        >
          <RefreshCw className={cn('w-4 h-4', isRefreshing && 'animate-spin')} />
          Atualizar
        </button>
      </div>

      <div className="divide-y divide-gray-100">
        {groupedFeeds.map(({ supermercado, feeds }) => (
          <div key={supermercado.id} className="p-4">
            <h4 className="font-medium text-gray-900 mb-3">
              {supermercado.nome}
              <span className="text-sm font-normal text-gray-500 ml-2">
                {supermercado.cidade}
              </span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {feeds.map((feed) => (
                <div
                  key={feed.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {getSourceIcon(feed.fonte)}
                    <div>
                      <p className="text-sm font-medium text-gray-700">
                        {feed.fonte}
                      </p>
                      <p className="text-xs text-gray-500">
                        Última: {formatTime(feed.ultimaColeta)}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {getStatusBadge(feed.status)}
                    {feed.ofertasEncontradas > 0 && (
                      <span className="text-xs text-emerald-600 font-medium">
                        {feed.ofertasEncontradas} ofertas
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
