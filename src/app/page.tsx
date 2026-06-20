import { Suspense } from 'react';
import { Sparkles, ArrowDown } from 'lucide-react';
import { getAllProducts, getCategories } from '@/lib/data';
import HomeClientWrapper from '@/components/HomeClientWrapper';
import LeadForm from '@/components/LeadForm';



// Interfaz para tipar el producto obtenido de Prisma en el servidor

interface DBProduct {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: unknown;
  currency: string | null;
  image: string;
  categoryId: string;
  isFeatured: boolean;
  rating: number | null;
  specs: string[];
  pros: string[];
  cons: string[];
  status: string;
  createdAt: Date;
  updatedAt: Date;
  category: {
    id: string;
    name: string;
    slug: string;
  };
}

function serializeProduct(prod: DBProduct) {
  return {
    ...prod,
    price: prod.price ? Number(prod.price) : null,
  };
}

export default async function Home() {
  // Cargar datos del servidor usando las funciones cacheadas con 'use cache'
  const rawProducts = await getAllProducts();
  const categories = await getCategories();

  const products = rawProducts.map(serializeProduct);

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-20 px-4">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950 border border-emerald-800 text-emerald-400 rounded-full text-xs font-semibold animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            Directorio Actualizado a 2026
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-none">
            Encuentra las mejores <span className="text-emerald-400">herramientas</span> y gadgets para tu setup
          </h1>
          
          <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Recomendamos herramientas IA, software avanzado y gadgets de productividad para creadores de contenido, freelancers y profesionales tecnológicos.
          </p>

          <div className="pt-4 flex justify-center">
            <a
              href="#directory"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:shadow-emerald-900/10"
            >
              Explorar Ofertas
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>
        </div>
      </section>

      {/* INLINE LEAD MAGNET */}
      <section className="max-w-5xl mx-auto px-4 w-full -mt-8 relative z-20">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="space-y-1 text-center md:text-left">
            <span className="px-2.5 py-1 text-[10px] font-extrabold bg-amber-100 text-amber-800 rounded-lg uppercase tracking-wider">
              Acceso Gratuito
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              Guía Tecnológica Definitiva 2026
            </h3>
            <p className="text-slate-500 text-xs sm:text-sm">
              Descarga el PDF con los 10 gadgets indispensables para duplicar tu productividad.
            </p>
          </div>
          
          <div className="w-full md:w-auto flex justify-center">
            <LeadForm source="inline-home" buttonText="Obtener Guía" />
          </div>
        </div>
      </section>

      {/* DIRECTORY SECTION */}
      <section id="directory" className="max-w-7xl mx-auto px-4 py-16 w-full flex-grow">
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Explora las herramientas recomendadas
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Filtra por categoría o busca en vivo para encontrar lo que necesitas.
          </p>
        </div>

        <Suspense fallback={
          <div className="text-center py-20">
            <p className="text-slate-500 text-sm animate-pulse">Cargando directorio de herramientas...</p>
          </div>
        }>
          <HomeClientWrapper products={products} categories={categories} />
        </Suspense>
      </section>
    </div>
  );
}
