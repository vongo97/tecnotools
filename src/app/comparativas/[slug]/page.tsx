import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Star, ExternalLink, ShieldCheck, CheckCircle2, ChevronRight, AlertTriangle } from 'lucide-react';
import { getProductBySlug } from '@/lib/data';
import { Metadata } from 'next';

export const unstable_instant = {
  prefetch: 'static',
  samples: [
    { params: { slug: 'chatgpt-plus-vs-notion-ai' } }
  ]
};

// Función auxiliar para separar el slug en dos productos
function parseComparisonSlugs(slug: string) {
  const parts = slug.split('-vs-');
  if (parts.length !== 2) return null;
  return {
    slug1: parts[0],
    slug2: parts[1],
  };
}

// Generar metadatos dinámicos
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const slugs = parseComparisonSlugs(slug);

  if (!slugs) {
    return { title: 'Comparativa no encontrada - TecnoTools' };
  }

  const prod1 = await getProductBySlug(slugs.slug1);
  const prod2 = await getProductBySlug(slugs.slug2);

  if (!prod1 || !prod2) {
    return { title: 'Comparativa no encontrada - TecnoTools' };
  }

  return {
    title: `${prod1.title} vs ${prod2.title} | ¿Cuál es Mejor? | TecnoTools`,
    description: `Comparativa a fondo entre ${prod1.title} y ${prod2.title}. Analizamos sus especificaciones técnicas, precio, pros y contras para ayudarte a elegir el mejor.`,
    alternates: {
      canonical: `/comparativas/${slug}`,
    },
  };
}

export default function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-slate-500 animate-pulse text-sm">Cargando datos comparativos de las herramientas...</p>
      </div>
    }>
      <ComparisonDetails params={params} />
    </Suspense>
  );
}

async function ComparisonDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const slugs = parseComparisonSlugs(slug);

  if (!slugs) {
    notFound();
    return null;
  }

  const prod1 = await getProductBySlug(slugs.slug1);
  const prod2 = await getProductBySlug(slugs.slug2);

  if (!prod1 || !prod2) {
    notFound();
    return null;
  }

  // Determinar ganador básico según la puntuación
  const winner = (prod1.rating || 5.0) >= (prod2.rating || 5.0) ? prod1 : prod2;

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* VOLVER & BREADCRUMBS */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-emerald-600 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Volver al Directorio
          </Link>
          
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <Link href="/" className="hover:underline">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-600 font-medium">Comparativa</span>
          </div>
        </div>

        {/* ENCABEZADO DE COMPARATIVA */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm text-center space-y-4">
          <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold uppercase tracking-wider inline-block">
            Cara a Cara
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Comparativa: <span className="text-emerald-600">{prod1.title}</span> vs <span className="text-emerald-600">{prod2.title}</span>
          </h1>
          <p className="text-slate-500 text-sm max-w-3xl mx-auto leading-relaxed">
            Analizamos cara a cara dos de las mejores opciones del mercado tecnológico. Compara sus especificaciones técnicas, ventajas y desventajas para elegir la ideal según tu presupuesto.
          </p>
        </div>

        {/* TABLA COMPARATIVA MÓVIL AMIGABLE */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-slate-900">Tabla Comparativa</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="p-5 text-sm font-bold text-slate-400 uppercase tracking-wider">Característica</th>
                  <th className="p-5 text-sm font-bold text-slate-900">{prod1.title}</th>
                  <th className="p-5 text-sm font-bold text-slate-900">{prod2.title}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-5 text-xs sm:text-sm font-semibold text-slate-500">Valoración</td>
                  <td className="p-5">
                    <div className="flex items-center gap-1 text-amber-400 text-sm font-bold">
                      <Star className="w-4 h-4 fill-current" />
                      <span>{prod1.rating?.toFixed(1) || '5.0'}</span>
                    </div>
                  </td>
                  <td className="p-5">
                    <div className="flex items-center gap-1 text-amber-400 text-sm font-bold">
                      <Star className="w-4 h-4 fill-current" />
                      <span>{prod2.rating?.toFixed(1) || '5.0'}</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="p-5 text-xs sm:text-sm font-semibold text-slate-500">Precio Aprox.</td>
                  <td className="p-5 text-slate-900 font-extrabold">
                    {prod1.price ? `$${Number(prod1.price).toFixed(2)}` : 'Gratis'}
                  </td>
                  <td className="p-5 text-slate-900 font-extrabold">
                    {prod2.price ? `$${Number(prod2.price).toFixed(2)}` : 'Gratis'}
                  </td>
                </tr>
                <tr>
                  <td className="p-5 text-xs sm:text-sm font-semibold text-slate-500">Especificaciones Clave</td>
                  <td className="p-5">
                    <ul className="space-y-1">
                      {prod1.specs.slice(0, 3).map((spec, i) => (
                        <li key={i} className="text-xs text-slate-600 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="p-5">
                    <ul className="space-y-1">
                      {prod2.specs.slice(0, 3).map((spec, i) => (
                        <li key={i} className="text-xs text-slate-600 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td className="p-5 text-xs sm:text-sm font-semibold text-slate-500">Enlace de Compra</td>
                  <td className="p-5">
                    <a
                      href={`/api/affiliate-clicks?productId=${prod1.id}&utm_source=comparison_page&utm_medium=cta_prod1`}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer min-h-[38px]"
                    >
                      Ver Oferta
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>
                  <td className="p-5">
                    <a
                      href={`/api/affiliate-clicks?productId=${prod2.id}&utm_source=comparison_page&utm_medium=cta_prod2`}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer min-h-[38px]"
                    >
                      Ver Oferta
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* COMPARACIÓN DE PROS Y CONTRAS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Ficha Producto 1 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
              {prod1.title}
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <h5 className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Pros</h5>
                <ul className="space-y-1.5">
                  {prod1.pros.slice(0, 3).map((pro, i) => (
                    <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h5 className="text-xs font-bold text-rose-700 uppercase tracking-wider">Contras</h5>
                <ul className="space-y-1.5">
                  {prod1.cons.slice(0, 3).map((con, i) => (
                    <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Ficha Producto 2 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
              {prod2.title}
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <h5 className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Pros</h5>
                <ul className="space-y-1.5">
                  {prod2.pros.slice(0, 3).map((pro, i) => (
                    <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h5 className="text-xs font-bold text-rose-700 uppercase tracking-wider">Contras</h5>
                <ul className="space-y-1.5">
                  {prod2.cons.slice(0, 3).map((con, i) => (
                    <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* VEREDICTO GANADOR */}
        <div className="bg-emerald-950 text-white rounded-3xl p-8 border border-emerald-900 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl" />
          
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="px-3 py-1 bg-emerald-900 text-emerald-300 rounded-lg text-[10px] font-bold uppercase tracking-wider inline-block">
              Nuestro Veredicto
            </span>
            <h3 className="text-2xl font-extrabold leading-tight">
              ¿Cuál te conviene elegir?
            </h3>
            <p className="text-emerald-200 text-sm leading-relaxed">
              Basándonos en la relación calidad-precio y las valoraciones editoriales, el ganador recomendado es el <strong>{winner.title}</strong>, principalmente por sus características mejor valoradas en el nicho. Sin embargo, si buscas una opción adaptada a un caso de uso específico, evalúa las ventajas individuales comparadas arriba.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={`/productos/${winner.slug}`}
                className="px-5 py-3 bg-white hover:bg-slate-100 text-slate-900 font-bold rounded-xl text-xs transition-colors cursor-pointer min-h-[40px] flex items-center justify-center"
              >
                Ver análisis completo
              </Link>
              <a
                href={`/api/affiliate-clicks?productId=${winner.id}&utm_source=comparison_page&utm_medium=verdict`}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer min-h-[40px] flex items-center justify-center"
              >
                Comprar Ganador
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
