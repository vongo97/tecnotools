import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Star, Sparkles, ExternalLink, HelpCircle, CheckCircle2, AlertTriangle } from 'lucide-react';
import { getBestOfListBySlug } from '@/lib/data';
import { prisma } from '@/lib/prisma';
import { Metadata } from 'next';

export const unstable_instant = {
  prefetch: 'static',
  samples: [
    {
      params: { slug: 'mejores-herramientas-ia' },
      searchParams: {
        utm_source: null,
        utm_medium: null,
        utm_campaign: null,
      },
    },
  ],
};

// Generar metadatos dinámicos
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const list = await getBestOfListBySlug(slug);

  if (!list) {
    return {
      title: 'Ranking no encontrado - TecnoTools',
    };
  }

  return {
    title: `${list.title} | Ranking Curado 2026 | TecnoTools`,
    description: list.description || `Compara los mejores productos tecnológicos y herramientas en este ranking numerado de TecnoTools. Pros, contras y veredictos honestos.`,
    alternates: {
      canonical: `/mejores/${list.slug}`,
    },
  };
}

export default function Page({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-slate-500 animate-pulse text-sm">Cargando el ranking de herramientas...</p>
      </div>
    }>
      <BestOfDetails params={params} searchParams={searchParams} />
    </Suspense>
  );
}

interface BestOfDetailsProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function BestOfDetails({ params, searchParams }: BestOfDetailsProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const list = await getBestOfListBySlug(slug);

  if (!list) {
    notFound();
    return null;
  }

  // Registrar visita a la página (PageView) de manera silenciosa en el servidor
  const utmSource = typeof resolvedSearchParams.utm_source === 'string' ? resolvedSearchParams.utm_source : undefined;
  const utmMedium = typeof resolvedSearchParams.utm_medium === 'string' ? resolvedSearchParams.utm_medium : undefined;
  const utmCampaign = typeof resolvedSearchParams.utm_campaign === 'string' ? resolvedSearchParams.utm_campaign : undefined;

  prisma.pageView.create({
    data: {
      pagePath: `/mejores/${slug}`,
      utmSource,
      utmMedium,
      utmCampaign,
    },
  }).catch((err) => {
    console.error('Error al guardar PageView en servidor:', err);
  });

  // Esquemas estructurados JSON-LD (SEO)
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'http://localhost:3000',
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Rankings',
        'item': `http://localhost:3000/mejores/${list.slug}`,
      },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'numberOfItems': list.products.length,
    'itemListElement': list.products.map((prod, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'item': {
        '@type': 'Product',
        'name': prod.title,
        'description': prod.description,
        'image': prod.image,
        'url': `http://localhost:3000/productos/${prod.slug}`,
      },
    })),
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4">
      {/* Inyección de JSON-LD para Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <div className="max-w-4xl mx-auto space-y-12">
        {/* BREADCRUMB & VOLVER */}
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-emerald-600 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Volver al Directorio
          </Link>
          <span className="text-xs text-slate-400">
            Estás viendo un <strong className="text-slate-600">Ranking Curado</strong>
          </span>
        </div>

        {/* CABECERA DEL RANKING */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl" />
          <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold uppercase tracking-wider inline-block">
            Top Recomendados 2026
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight relative z-10">
            {list.title}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed relative z-10">
            {list.description}
          </p>
        </div>

        {/* LISTADO DE ITEMS DEL RANKING */}
        <div className="space-y-10">
          {list.products.map((product, index) => {
            const position = index + 1;
            return (
              <article
                key={product.id}
                className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col group relative"
              >
                {/* Indicador de posición flotante */}
                <div className="absolute top-4 left-4 z-10 bg-slate-900 text-white w-10 h-10 rounded-2xl flex items-center justify-center font-black text-lg shadow-md border border-slate-800">
                  #{position}
                </div>

                {/* Imagen del Producto en el Top */}
                <div className="aspect-[21/9] bg-slate-100 relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    loading="lazy"
                  />
                  {product.isFeatured && (
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-lg flex items-center gap-1 shadow-sm">
                        <Sparkles className="w-3.5 h-3.5" /> Mejor opción
                      </span>
                    </div>
                  )}
                </div>

                {/* Detalles de Ficha */}
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        {product.category.name}
                      </span>
                      <div className="flex items-center gap-1 text-amber-400">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-bold text-slate-600 ml-0.5">
                          {product.rating?.toFixed(1) || '5.0'}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors leading-tight">
                      {product.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Pros y contras en el ranking */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-emerald-50/30 rounded-2xl p-4 border border-emerald-100/30 space-y-2">
                      <h4 className="font-bold text-emerald-800 text-xs flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Lo que nos gusta
                      </h4>
                      <ul className="space-y-1">
                        {product.pros.slice(0, 2).map((pro, i) => (
                          <li key={i} className="text-xs text-slate-600 leading-snug">
                            • {pro}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-rose-50/30 rounded-2xl p-4 border border-rose-100/30 space-y-2">
                      <h4 className="font-bold text-rose-800 text-xs flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                        Lo que puede mejorar
                      </h4>
                      <ul className="space-y-1">
                        {product.cons.slice(0, 2).map((con, i) => (
                          <li key={i} className="text-xs text-slate-600 leading-snug">
                            • {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Fila de precio y acciones */}
                  <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-2xl font-black text-slate-900">
                      {product.price ? `$${Number(product.price).toFixed(2)}` : 'Gratis'}
                    </div>

                    <div className="flex gap-3 w-full sm:w-auto">
                      <Link
                        href={`/productos/${product.slug}`}
                        className="px-5 py-3 border border-slate-200 hover:border-slate-300 text-slate-700 font-bold rounded-xl text-center text-xs transition-colors cursor-pointer min-h-[44px] flex items-center justify-center sm:flex-1"
                      >
                        Ver análisis
                      </Link>
                      <a
                        href={`/api/affiliate-clicks?productId=${product.id}&utm_source=bestof_page&utm_medium=top_${position}`}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-center text-xs transition-colors cursor-pointer shadow-md hover:shadow-lg min-h-[44px] flex items-center justify-center gap-1.5 sm:flex-1"
                      >
                        Ver Oferta
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* AVISO DE TRANSPARENCIA EN EL RANKING */}
        <div className="bg-slate-100 rounded-3xl p-6 border border-slate-200/50 flex flex-col sm:flex-row items-start gap-4">
          <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0">
            <HelpCircle className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-slate-800 text-sm">¿Cómo mantenemos este ranking honesto?</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              No aceptamos pagos de marcas para alterar nuestras posiciones de rankings. Reevaluamos los gadgets basándonos en la experiencia real del usuario, actualizaciones de software y cambios de precios en 2026. Al hacer clic en un enlace de oferta, podemos recibir una comisión que nos ayuda a mantener este proyecto activo sin costo adicional para ti.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
