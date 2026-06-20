'use client';

import { useState, useEffect } from 'react';
import { LayoutDashboard, Users, MousePointerClick, BarChart3, RefreshCw, Key, ArrowRight, ShieldCheck, AlertCircle, Star } from 'lucide-react';

interface StatsSummary {
  totalViews: number;
  totalLeads: number;
  totalClicks: number;
  globalCtr: number;
}

interface ProductStat {
  id: string;
  title: string;
  category: string;
  price: number;
  clicks: number;
}

interface LeadsStat {
  source?: string;
  interest?: string;
  count: number;
}

interface ViewsStat {
  path?: string;
  source?: string;
  count: number;
}

interface TrendStat {
  date: string;
  views: number;
}

interface StatsResponse {
  summary: StatsSummary;
  clicksByProduct: ProductStat[];
  leadsBySource: LeadsStat[];
  leadsByInterest: LeadsStat[];
  viewsByPage: ViewsStat[];
  viewsByUtmSource: ViewsStat[];
  trafficTrend: TrendStat[];
}

export default function Dashboard() {
  const [authorized, setAuthorized] = useState(false);
  const [tokenInput, setTokenInput] = useState('');
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchStats = async (token: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/admin/stats?token=${token}`);
      const data = await res.json();

      if (res.ok) {
        setStats(data);
        setAuthorized(true);
        localStorage.setItem('tecnotools_admin_token', token);
      } else {
        setError(data.error || 'Token inválido.');
        setAuthorized(false);
        localStorage.removeItem('tecnotools_admin_token');
      }
    } catch {
      setError('Error al conectar con la API de estadísticas.');
    } finally {
      setLoading(false);
    }
  };

  // Cargar token del localStorage
  useEffect(() => {
    const savedToken = localStorage.getItem('tecnotools_admin_token');
    if (savedToken) {
      const timer = setTimeout(() => {
        fetchStats(savedToken);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tokenInput) return;
    fetchStats(tokenInput);
  };

  const handleRefresh = () => {
    const token = localStorage.getItem('tecnotools_admin_token');
    if (token) fetchStats(token);
  };

  const handleLogout = () => {
    localStorage.removeItem('tecnotools_admin_token');
    setAuthorized(false);
    setStats(null);
    setTokenInput('');
  };

  // PANTALLA DE ACCESO (LOGIN)
  if (!authorized) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4 bg-slate-50">
        <div className="bg-white p-8 rounded-3xl max-w-md w-full border border-slate-200/80 shadow-xl space-y-6">
          <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 shadow-sm">
            <LayoutDashboard className="w-7 h-7" />
          </div>

          <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-slate-900">Panel de Control</h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Accede a las métricas del negocio e ingresos de TecnoTools.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1.5 relative">
              <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="password"
                required
                placeholder="Ingresa la clave de administrador"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-slate-800 text-sm transition-all min-h-[44px]"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-xs text-rose-600 bg-rose-50 p-3 rounded-lg border border-rose-100">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-400 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md hover:shadow-lg min-h-[44px]"
            >
              {loading ? 'Validando...' : 'Acceder al Panel'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  // Encontrar el valor máximo de la tendencia para escalar el gráfico de barras nativo
  const maxTrendValue = Math.max(...stats.trafficTrend.map((t) => t.views), 1);

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* ENCABEZADO Y CONTROLES */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 leading-tight">Consola de KPIs</h1>
              <p className="text-slate-500 text-xs">Métricas de tráfico, conversión y monetización.</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRefresh}
              className="p-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer min-h-[40px] flex items-center gap-1.5"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refrescar
            </button>
            <button
              onClick={handleLogout}
              className="p-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer min-h-[40px]"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>

        {/* TARJETAS GLOBALES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card Visitas */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Visitas Totales</span>
              <div className="text-3xl font-black text-slate-900">{stats.summary.totalViews}</div>
            </div>
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6" />
            </div>
          </div>

          {/* Card Leads */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Leads Registrados</span>
              <div className="text-3xl font-black text-slate-900">{stats.summary.totalLeads}</div>
            </div>
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
          </div>

          {/* Card Clics */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Clics de Afiliado</span>
              <div className="text-3xl font-black text-slate-900">{stats.summary.totalClicks}</div>
            </div>
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
              <MousePointerClick className="w-6 h-6" />
            </div>
          </div>

          {/* Card CTR */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between group hover:shadow-md transition-shadow">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">CTR Promedio</span>
              <div className="text-3xl font-black text-slate-900">{stats.summary.globalCtr}%</div>
            </div>
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
              <Star className="w-6 h-6 fill-current" />
            </div>
          </div>
        </div>

        {/* TENDENCIA DE VISITAS & CANALES */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Gráfico de barras de tendencia */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Visitas de Página (Últimos 7 días)</h3>
              <p className="text-xs text-slate-400">Tendencia semanal de adquisición de tráfico.</p>
            </div>

            <div className="h-48 flex items-end gap-3 pt-6 border-b border-slate-200/60 pb-2">
              {stats.trafficTrend.map((day) => {
                const heightPercentage = (day.views / maxTrendValue) * 100;
                const formattedDate = day.date.slice(5); // MM-DD
                return (
                  <div key={day.date} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end">
                    <div className="text-[10px] font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {day.views}
                    </div>
                    <div
                      style={{ height: `${heightPercentage}%` }}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 rounded-t-lg transition-all duration-500 min-h-[4px]"
                    />
                    <div className="text-[9px] font-bold text-slate-400 rotate-45 sm:rotate-0 mt-1">
                      {formattedDate}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Canales de Adquisición */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-900">Canales de Tráfico</h3>
              <p className="text-xs text-slate-400">Visitas por UTM Source.</p>
            </div>

            <div className="space-y-4">
              {stats.viewsByUtmSource.length === 0 ? (
                <p className="text-slate-400 text-xs text-center py-10">Sin datos de tráfico registrados.</p>
              ) : (
                stats.viewsByUtmSource.map((channel, i) => {
                  const maxCount = Math.max(...stats.viewsByUtmSource.map((c) => c.count), 1);
                  const widthPercentage = (channel.count / maxCount) * 100;
                  return (
                    <div key={i} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-bold text-slate-700">
                        <span className="capitalize">{channel.source || 'Orgánico / Directo'}</span>
                        <span>{channel.count}</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2">
                        <div
                          style={{ width: `${widthPercentage}%` }}
                          className="bg-indigo-600 h-2 rounded-full"
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* CLICS POR PRODUCTO */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900">Rendimiento de Clics de Afiliado por Producto</h3>
            <p className="text-xs text-slate-400">Listado de productos ordenados por volumen de clics salientes.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Producto</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Categoría</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Precio</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Clics Totales</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {stats.clicksByProduct.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-10 text-center text-slate-400 text-xs">
                      No se han registrado clics de afiliados aún.
                    </td>
                  </tr>
                ) : (
                  stats.clicksByProduct.map((prod) => (
                    <tr key={prod.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-bold text-slate-800">{prod.title}</td>
                      <td className="p-4 text-slate-500 font-medium">{prod.category}</td>
                      <td className="p-4 text-slate-800 font-extrabold">${prod.price.toFixed(2)}</td>
                      <td className="p-4">
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-800 font-extrabold rounded-lg border border-emerald-100 text-xs">
                          {prod.clicks} clics
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* FUENTES DE LEADS & TOP PÁGINAS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Leads por Fuente */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-base font-bold text-slate-900">Origen de los Leads</h3>
            <div className="space-y-3">
              {stats.leadsBySource.length === 0 ? (
                <p className="text-slate-400 text-xs text-center py-10">Sin leads registrados.</p>
              ) : (
                stats.leadsBySource.map((leadSource, i) => (
                  <div key={i} className="flex justify-between items-center text-xs font-bold text-slate-700 py-2 border-b border-slate-100/50 last:border-0">
                    <span className="capitalize">{leadSource.source || 'Desconocido'}</span>
                    <span className="bg-slate-100 px-3 py-1 rounded-full text-slate-600">{leadSource.count} leads</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Top Páginas Vistas */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-base font-bold text-slate-900">Páginas Más Visitadas (Tráfico)</h3>
            <div className="space-y-3">
              {stats.viewsByPage.length === 0 ? (
                <p className="text-slate-400 text-xs text-center py-10">Sin visitas registradas.</p>
              ) : (
                stats.viewsByPage.map((page, i) => (
                  <div key={i} className="flex justify-between items-center text-xs font-bold text-slate-700 py-2 border-b border-slate-100/50 last:border-0">
                    <span className="font-mono text-slate-500">{page.path}</span>
                    <span className="bg-blue-50 border border-blue-100 text-blue-800 px-3 py-1 rounded-full">{page.count} visitas</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
