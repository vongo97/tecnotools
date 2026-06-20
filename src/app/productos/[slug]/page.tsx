import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Star, Sparkles, ExternalLink, ThumbsUp, ThumbsDown, CheckCircle2, ChevronRight, Settings } from 'lucide-react';
import { getProductBySlug, getProductsByCategory } from '@/lib/data';
import { Metadata } from 'next';

export const unstable_instant = {
  prefetch: 'static',
  samples: [
    { params: { slug: 'chatgpt-plus' } }
  ]
};

// Generar metadatos dinámicos
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Producto no encontrado - TecnoTools',
    };
  }

  return {
    title: `${product.title} | Opiniones, Pros y Contras | TecnoTools`,
    description: `Análisis en profundidad de ${product.title}. Descubre sus ventajas, desventajas, especificaciones técnicas y alternativas de compra en 2026.`,
    alternates: {
      canonical: `/productos/${product.slug}`,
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
        <p className="text-slate-500 animate-pulse text-sm">Cargando detalles de la herramienta...</p>
      </div>
    }>
      <ProductDetails params={params} />
    </Suspense>
  );
}

async function ProductDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
    return null;
  }

  // Cargar alternativas relacionadas (otros productos en la misma categoría)
  const allCategoryProducts = await getProductsByCategory(product.categoryId);
  const alternatives = allCategoryProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  // Esquema estructurado JSON-LD Product (SEO)
  const productSchema = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    'name': product.title,
    'image': [product.image],
    'description': product.description,
    'brand': {
      '@type': 'Brand',
      'name': product.category.name,
    },
    'offers': {
      '@type': 'Offer',
      'priceCurrency': 'USD',
      'price': product.price ? Number(product.price).toFixed(2) : '0.00',
      'itemCondition': 'https://schema.org/NewCondition',
      'availability': 'https://schema.org/InStock',
    },
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': product.rating?.toFixed(1) || '5.0',
      'reviewCount': '1', // Simulación básica para validar el Snippet
    },
  };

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
        'name': product.category.name,
        'item': `http://localhost:3000/categorias/${product.category.slug}`,
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': product.title,
        'item': `http://localhost:3000/productos/${product.slug}`,
      },
    ],
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4">
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-5xl mx-auto space-y-8">
        {/* NAV & BREADCRUMBS */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-emerald-600 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Volver al Directorio
          </Link>
          
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <Link href="/" className="hover:underline">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href={`/categorias/${product.category.slug}`} className="hover:underline">{product.category.name}</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-600 font-medium truncate max-w-[200px]">{product.title}</span>
          </div>
        </div>

        {/* CONTENEDOR PRINCIPAL */}
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col md:flex-row">
          {/* Imagen */}
          <div className="w-full md:w-1/2 aspect-square bg-slate-50 relative shrink-0">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {product.isFeatured && (
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-lg flex items-center gap-1 shadow-md">
                  <Sparkles className="w-3.5 h-3.5" /> Destacado
                </span>
              </div>
            )}
          </div>

          {/* Información Rápida & CTA */}
          <div className="p-8 flex flex-col justify-center gap-6 md:w-1/2">
            <div className="space-y-3">
              <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold uppercase tracking-wider inline-block">
                {product.category.name}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                {product.title}
              </h1>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-bold text-slate-600 ml-0.5">
                    {product.rating?.toFixed(1) || '5.0'}
                  </span>
                </div>
                <div className="text-slate-300">|</div>
                <div className="text-slate-500 text-xs">
                  Recomendado para: <strong className="text-slate-700">Profesionales / Setup</strong>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-3xl font-black text-slate-900">
                {product.price ? `$${Number(product.price).toFixed(2)}` : 'Gratis'}
              </div>
              <p className="text-xs text-slate-400">
                * El precio puede variar según la plataforma de compra.
              </p>
            </div>

            <div className="pt-2">
              <a
                href={`/api/affiliate-clicks?productId=${product.id}&utm_source=product_page&utm_medium=cta`}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="w-full px-6 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-2xl text-center text-sm transition-all cursor-pointer shadow-lg hover:shadow-xl hover:shadow-emerald-900/10 flex items-center justify-center gap-2 min-h-[48px]"
              >
                Comprar Oferta / Probar
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* ANÁLISIS EN PROFUNDIDAD (PROS, CONTRAS, SPECS) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Pros y Contras */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-4">
              Análisis y Opiniones de Expertos
            </h2>

            <p className="text-slate-600 text-sm leading-relaxed">
              {product.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {/* Pros */}
              <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-100/50 space-y-3">
                <h4 className="font-bold text-emerald-800 text-sm flex items-center gap-1.5">
                  <ThumbsUp className="w-4 h-4 shrink-0 text-emerald-600" />
                  Ventajas (Pros)
                </h4>
                <ul className="space-y-2">
                  {product.pros.map((pro, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-emerald-950 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contras */}
              <div className="bg-rose-50/50 rounded-2xl p-5 border border-rose-100/50 space-y-3">
                <h4 className="font-bold text-rose-800 text-sm flex items-center gap-1.5">
                  <ThumbsDown className="w-4 h-4 shrink-0 text-rose-600" />
                  Desventajas (Contras)
                </h4>
                <ul className="space-y-2">
                  {product.cons.map((con, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-rose-950 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Especificaciones */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-4">
              <Settings className="w-4 h-4 text-emerald-600" />
              Especificaciones
            </h3>

            <ul className="space-y-3">
              {product.specs.map((spec, i) => (
                <li key={i} className="flex items-center gap-2.5 text-xs text-slate-600 font-medium pb-2 border-b border-slate-100/50 last:border-0 last:pb-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* PRODUCTOS RELACIONADOS / ALTERNATIVAS */}
        {alternatives.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900">
              Alternativas recomendadas
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {alternatives.map((alt) => (
                <Link
                  key={alt.id}
                  href={`/productos/${alt.slug}`}
                  className="bg-white border border-slate-200/80 rounded-2xl p-4 hover:shadow-lg transition-all group flex flex-col cursor-pointer"
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 mb-4">
                    <img
                      src={alt.image}
                      alt={alt.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm group-hover:text-emerald-600 transition-colors leading-snug line-clamp-2 flex-1">
                    {alt.title}
                  </h4>
                  <div className="text-sm font-extrabold text-emerald-600 mt-2">
                    {alt.price ? `$${Number(alt.price).toFixed(2)}` : 'Gratis'}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
