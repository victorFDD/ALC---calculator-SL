'use client';

import { useState } from 'react';
import {
  ShoppingCart,
  Store,
  RefreshCw,
  Bell,
  TrendingDown,
  Package,
} from 'lucide-react';
import { Header } from '@/components/price-tracker/Header';
import { StatsCard } from '@/components/price-tracker/StatsCard';
import { PriceComparisonTable } from '@/components/price-tracker/PriceComparisonTable';
import { TrendCard } from '@/components/price-tracker/TrendCard';
import { SocialFeedMonitor } from '@/components/price-tracker/SocialFeedMonitor';
import { AlertsPanel } from '@/components/price-tracker/AlertsPanel';
import { CategoryFilter } from '@/components/price-tracker/CategoryFilter';
import { dashboardStats, tendenciasPrecos } from '@/data/mock-data';
import { CategoriaEnum } from '@/types/price-tracker';

export default function PriceTrackerDashboard() {
  const [selectedCategoria, setSelectedCategoria] = useState<CategoriaEnum | null>(null);

  const formatDate = (date: Date) => {
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard de Preços
          </h1>
          <p className="text-gray-500 mt-1">
            Monitore os preços dos supermercados concorrentes em Goiás
          </p>
          <p className="text-sm text-gray-400 mt-1">
            Última atualização: {formatDate(dashboardStats.ultimaAtualizacao)}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatsCard
            title="Produtos Monitorados"
            value={dashboardStats.totalProdutos}
            icon={Package}
            description="Itens sendo rastreados"
          />
          <StatsCard
            title="Supermercados"
            value={dashboardStats.totalSupermercados}
            icon={Store}
            description="Concorrentes ativos"
          />
          <StatsCard
            title="Coletas Hoje"
            value={dashboardStats.coletasHoje}
            icon={RefreshCw}
            description="Atualizações de preço"
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Alertas Ativos"
            value={dashboardStats.alertasAtivos}
            icon={Bell}
            description="Notificações pendentes"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Price Comparison */}
          <div className="lg:col-span-2 space-y-6">
            <CategoryFilter
              selected={selectedCategoria}
              onSelect={setSelectedCategoria}
            />
            <PriceComparisonTable categoriaFiltro={selectedCategoria ?? undefined} />
          </div>

          {/* Right Column - Trends & Alerts */}
          <div className="space-y-6">
            <TrendCard tendencias={tendenciasPrecos} />
            <AlertsPanel />
          </div>
        </div>

        {/* Social Feed Monitor */}
        <div className="mt-8">
          <SocialFeedMonitor />
        </div>

        {/* Footer Info */}
        <div className="mt-8 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
          <div className="flex items-start gap-3">
            <TrendingDown className="w-6 h-6 text-emerald-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-emerald-800">
                Economia Potencial do Dia
              </h3>
              <p className="text-sm text-emerald-700 mt-1">
                Ao escolher sempre o menor preço entre os concorrentes, você pode
                economizar até <span className="font-bold">R$ 47,50</span> na
                cesta básica de hoje.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
