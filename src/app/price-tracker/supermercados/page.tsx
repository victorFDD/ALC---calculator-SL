'use client';

import { useState } from 'react';
import {
  Store,
  MapPin,
  Instagram,
  Facebook,
  Globe,
  Plus,
  Settings,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { Header } from '@/components/price-tracker/Header';
import { cn } from '@/lib/utils';
import { supermercados, registrosPrecos } from '@/data/mock-data';

export default function SupermercadosPage() {
  const [showAddModal, setShowAddModal] = useState(false);

  const getSupermercadoStats = (supermercadoId: string) => {
    const registros = registrosPrecos.filter((r) => r.supermercadoId === supermercadoId);
    const ofertas = registros.filter((r) => r.precoPromocional !== undefined);
    const ultimaColeta = registros.length > 0
      ? new Date(Math.max(...registros.map((r) => r.dataColeta.getTime())))
      : null;

    return {
      totalProdutos: registros.length,
      totalOfertas: ofertas.length,
      ultimaColeta,
    };
  };

  const formatDate = (date: Date | null) => {
    if (!date) return 'Nunca';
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
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Supermercados Monitorados
            </h1>
            <p className="text-gray-500 mt-1">
              Gerencie os supermercados concorrentes que estão sendo rastreados
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Adicionar Supermercado
          </button>
        </div>

        {/* Supermercados Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {supermercados.map((sup) => {
            const stats = getSupermercadoStats(sup.id);
            return (
              <div
                key={sup.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Header */}
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                        <Store className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{sup.nome}</h3>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <MapPin className="w-3 h-3" />
                          {sup.cidade}, {sup.estado}
                        </div>
                      </div>
                    </div>
                    <span
                      className={cn(
                        'px-2 py-1 text-xs font-medium rounded-full',
                        sup.ativo
                          ? 'bg-green-50 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      )}
                    >
                      {sup.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div className="p-4 grid grid-cols-2 gap-4 border-b border-gray-100">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.totalProdutos}
                    </p>
                    <p className="text-xs text-gray-500">Produtos</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-600">
                      {stats.totalOfertas}
                    </p>
                    <p className="text-xs text-gray-500">Ofertas Ativas</p>
                  </div>
                </div>

                {/* Social Links */}
                <div className="p-4 border-b border-gray-100">
                  <p className="text-xs font-medium text-gray-500 uppercase mb-2">
                    Fontes de Dados
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {sup.redesSociais.instagram && (
                      <a
                        href={`https://instagram.com/${sup.redesSociais.instagram.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-1 bg-pink-50 text-pink-600 rounded-lg text-xs hover:bg-pink-100 transition-colors"
                      >
                        <Instagram className="w-3 h-3" />
                        Instagram
                      </a>
                    )}
                    {sup.redesSociais.facebook && (
                      <a
                        href={`https://facebook.com/${sup.redesSociais.facebook}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs hover:bg-blue-100 transition-colors"
                      >
                        <Facebook className="w-3 h-3" />
                        Facebook
                      </a>
                    )}
                    {sup.redesSociais.site && (
                      <a
                        href={sup.redesSociais.site}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs hover:bg-gray-200 transition-colors"
                      >
                        <Globe className="w-3 h-3" />
                        Site
                      </a>
                    )}
                  </div>
                </div>

                {/* Last Update & Actions */}
                <div className="p-4 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>Última coleta: {formatDate(stats.ultimaColeta)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                        title="Coletar agora"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                      <button
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Configurações"
                      >
                        <Settings className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Instructions Card */}
        <div className="mt-8 bg-emerald-50 rounded-xl border border-emerald-100 p-6">
          <h3 className="font-semibold text-emerald-800 mb-2">
            Como adicionar um novo supermercado?
          </h3>
          <ol className="text-sm text-emerald-700 space-y-2 list-decimal list-inside">
            <li>Clique no botão "Adicionar Supermercado" acima</li>
            <li>Preencha os dados básicos (nome, cidade, estado)</li>
            <li>
              Adicione os links das redes sociais (Instagram, Facebook) e/ou site
            </li>
            <li>
              O sistema começará a coletar as ofertas automaticamente de acordo
              com o agendamento configurado
            </li>
          </ol>
        </div>

        {/* Add Modal Placeholder */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Adicionar Supermercado
              </h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome do Supermercado
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Supermercado Central"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cidade
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Goiânia"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Estado
                    </label>
                    <input
                      type="text"
                      value="GO"
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Instagram
                  </label>
                  <input
                    type="text"
                    placeholder="@usuario"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Facebook
                  </label>
                  <input
                    type="text"
                    placeholder="nome.pagina"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Site
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    Salvar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
