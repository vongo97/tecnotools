'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Heart, Star, Sparkles, ArrowRight } from 'lucide-react';

interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number | null;
  image: string;
  categoryId: string;
  rating: number | null;
  isFeatured: boolean;
  specs: string[];
  category: {
    id: string;
    name: string;
    slug: string;
  };
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface ProductExplorerProps {
  products: Product[];
  categories: Category[];
}

export default function ProductExplorer({ products, categories }: ProductExplorerProps) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('todos');
  const [sortBy, setSortBy] = useState('featured');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  // Cargar favoritos del localStorage
  useEffect(() => {
    const saved = localStorage.getItem('tecnotools_favorites');
    if (saved) {
      // Difeir la llamada para evitar el render en cascada síncrono reportado por el linter
      setTimeout(() => {
        setFavorites(JSON.parse(saved));
      }, 0);
    }
  }, []);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    let updated;
    if (favorites.includes(id)) {
      updated = favorites.filter((favId) => favId !== id);
    } else {
      updated = [...favorites, id];
    }
    setFavorites(updated);
    localStorage.setItem('tecnotools_favorites', JSON.stringify(updated));
  };

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase()) ||
                            product.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'todos' || product.category.slug === activeCategory;
      const matchesFavorite = !showOnlyFavorites || favorites.includes(product.id);
      return matchesSearch && matchesCategory && matchesFavorite;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return Number(a.price) - Number(b.price);
      if (sortBy === 'price-desc') return Number(b.price) - Number(a.price);
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      // default: featured first, then rating
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0) || (b.rating || 0) - (a.rating || 0);
    });

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* SIDEBAR FILTERS */}
      <aside className="lg:w-64 shrink-0 space-y-6">
        {/* BUSCADOR */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar herramientas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm text-slate-800 placeholder-slate-400 min-h-[44px] transition-all"
          />
        </div>

        {/* CATEGORÍAS */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Categorías</h3>
          <div className="flex flex-wrap lg:flex-col gap-1.5">
            <button
              onClick={() => setActiveCategory('todos')}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all text-left cursor-pointer min-h-[38px] ${
                activeCategory === 'todos'
                  ? 'bg-emerald-50 text-emerald-700 font-bold border-l-2 border-emerald-600'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              Todos los productos
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all text-left cursor-pointer min-h-[38px] ${
                  activeCategory === cat.slug
                    ? 'bg-emerald-50 text-emerald-700 font-bold border-l-2 border-emerald-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* ORDENACIÓN Y FAVORITOS */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Ordenar por</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 min-h-[40px] cursor-pointer"
            >
              <option value="featured">Destacados</option>
              <option value="rating">Mejor Valorados</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
            </select>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <button
              onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer min-h-[40px] ${
                showOnlyFavorites
                  ? 'bg-rose-50 border-rose-200 text-rose-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:text-rose-600'
              }`}
            >
              <span className="flex items-center gap-2">
                <Heart className={`w-4 h-4 ${showOnlyFavorites ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`} />
                Mis Favoritos
              </span>
              <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px]">
                {favorites.length}
              </span>
            </button>
          </div>
        </div>
      </aside>

      {/* PRODUCTS GRID */}
      <div className="flex-grow">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 shadow-sm max-w-3xl mx-auto">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6 text-slate-400" />
            </div>
            <h3 className="font-bold text-lg text-slate-800 mb-1">No se encontraron herramientas</h3>
            <p className="text-slate-500 text-sm max-w-sm mx-auto mb-6">
              Prueba a cambiar tus criterios de búsqueda o restablece los filtros para seguir explorando.
            </p>
            <button
              onClick={() => {
                setActiveCategory('todos');
                setSearch('');
                setShowOnlyFavorites(false);
              }}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              Restablecer todos los filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const isFav = favorites.includes(product.id);
              return (
                <Link
                  key={product.id}
                  href={`/productos/${product.slug}`}
                  className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden hover:shadow-xl hover:border-slate-300 transition-all flex flex-col group cursor-pointer"
                >
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 flex gap-1">
                      <span className="px-2.5 py-1 bg-white/95 backdrop-blur-sm text-slate-800 text-[10px] font-bold rounded-lg shadow-sm">
                        {product.category.name}
                      </span>
                      {product.isFeatured && (
                        <span className="px-2.5 py-1 bg-emerald-600 text-white text-[10px] font-bold rounded-lg flex items-center gap-1 shadow-sm">
                          <Sparkles className="w-3 h-3" /> Destacado
                        </span>
                      )}
                    </div>
                    <button
                      onClick={(e) => toggleFavorite(product.id, e)}
                      className="absolute top-3 right-3 p-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-sm hover:text-rose-500 text-slate-400 transition-colors z-10 cursor-pointer min-w-[34px] min-h-[34px] flex items-center justify-center"
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-1 mb-2 text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="text-xs font-semibold text-slate-500 ml-0.5">
                        {product.rating?.toFixed(1) || '5.0'}
                      </span>
                    </div>

                    <h3 className="font-bold text-slate-900 leading-snug mb-2 group-hover:text-emerald-600 transition-colors flex-1 line-clamp-2">
                      {product.title}
                    </h3>

                    <p className="text-slate-500 text-xs line-clamp-2 mb-4 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="border-t border-slate-100 pt-4 mt-auto flex items-center justify-between">
                      <div className="text-base font-extrabold text-emerald-600">
                        {product.price ? `$${Number(product.price).toFixed(2)}` : 'Gratis'}
                      </div>
                      <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Ver oferta
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
