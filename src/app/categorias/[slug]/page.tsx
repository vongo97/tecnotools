import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Star, Sparkles, ArrowRight, HelpCircle } from 'lucide-react';
import { getCategoryBySlug, getProductsByCategory } from '@/lib/data';
import { Metadata } from 'next';

export const unstable_instant = {
  prefetch: 'static',
  samples: [
    { params: { slug: 'herramientas-ia' } }
  ]
};

// Generar metadatos dinámicos para SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    return {
      title: 'Categoría no encontrada - TecnoTools',
    };
  }

  return {
    title: `${category.name} - Las Mejores Herramientas Recomendadas | TecnoTools`,
    description: category.description || `Explora nuestra selección curada de ${category.name}. Opiniones, pros/contras, precios y comparativas honestas de tecnología.`,
    alternates: {
      canonical: `/categorias/${category.slug}`,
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
        <p className="text-slate-500 animate-pulse text-sm">Cargando herramientas de la categoría...</p>
      </div>
    }>
      <CategoryDetails params={params} />
    </Suspense>
  );
}

async function CategoryDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
    return null;
  }

  const products = await getProductsByCategory(category.id);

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
        'name': category.name,
        'item': `http://localhost:3000/categorias/${category.slug}`,
      },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'numberOfItems': products.length,
    'itemListElement': products.map((prod, index) => ({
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

  // FAQs dinámicas de la categoría
  const faqs = [
    {
      q: `¿Cómo eligen los productos en la categoría ${category.name}?`,
      a: `Analizamos detalladamente las especificaciones, opiniones de usuarios verificados y, siempre que es posible, probamos los productos de forma presencial o digital. Solo recomendamos aquellos que ofrecen la mejor relación calidad-precio y resuelven problemas reales.`,
    },
    {
      q: `¿Las recomendaciones de ${category.name} se actualizan regularmente?`,
      a: `Sí, actualizamos los precios, enlaces y análisis de especificaciones constantemente para asegurar que la información siga siendo precisa y útil en 2026.`,
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.a,
      },
    })),
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4">
      {/* Schemas de SEO inyectados */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-7xl mx-auto space-y-12">
        {/* BREADCRUMB & VOLVER */}
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-emerald-600 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Volver al Directorio
          </Link>
          <span className="text-xs text-slate-400">
            Categoría: <strong className="text-slate-600">{category.name}</strong>
          </span>
        </div>

        {/* HEADER CATEGORÍA */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-4">
          <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold uppercase tracking-wider inline-block">
            Directorio Curado
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Recomendaciones en <span className="text-emerald-600">{category.name}</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl">
            {category.description}
          </p>
        </div>

        {/* LISTADO DE PRODUCTOS */}
        <div className="space-y-8">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {products.length} {products.length === 1 ? 'herramienta recomendada' : 'herramientas recomendadas'}
          </h2>

          <div className="grid grid-cols-1 gap-8">
            {products.map((product) => (
              <article
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/85 hover:border-slate-300 hover:shadow-lg transition-all flex flex-col lg:flex-row relative group"
              >
                {/* Imagen */}
                <div className="w-full lg:w-[350px] shrink-0 bg-slate-100 aspect-[4/3] lg:aspect-auto relative min-h-[240px]">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {product.isFeatured && (
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-lg flex items-center gap-1 shadow-sm">
                        <Sparkles className="w-3.5 h-3.5" /> Destacado
                      </span>
                    </div>
                  )}
                </div>

                {/* Contenido Ficha */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-1 text-amber-400">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-bold text-slate-600 ml-0.5">
                          {product.rating?.toFixed(1) || '5.0'}
                        </span>
                      </div>
                      <div className="text-lg font-extrabold text-emerald-600">
                        {product.price ? `$${Number(product.price).toFixed(2)}` : 'Gratis'}
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors leading-tight">
                      {product.title}
                    </h3>

                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                      {product.description}
                    </p>

                    {/* Especificaciones Rápidas */}
                    {product.specs && product.specs.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {product.specs.slice(0, 3).map((spec, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg border border-slate-200/50"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Acciones */}
                  <div className="flex flex-col sm:flex-row gap-3 border-t border-slate-100 pt-6 mt-auto">
                    <Link
                      href={`/productos/${product.slug}`}
                      className="px-5 py-3 border border-slate-200 hover:border-slate-300 text-slate-700 font-bold rounded-xl text-center text-xs transition-colors cursor-pointer min-h-[44px] flex items-center justify-center gap-1 sm:flex-1"
                    >
                      Ver análisis y detalles
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    
                    <a
                      href={`/api/affiliate-clicks?productId=${product.id}&utm_source=category_page&utm_medium=click`}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-center text-xs transition-colors cursor-pointer shadow-md hover:shadow-lg min-h-[44px] flex items-center justify-center gap-1.5 sm:flex-1"
                    >
                      Ver Oferta
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* FAQs SECCIÓN */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-600" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Preguntas frecuentes sobre {category.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {faqs.map((faq, i) => (
              <div key={i} className="space-y-2 border-b border-slate-100 pb-4 md:border-b-0 md:pb-0">
                <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                  {faq.q}
                </h4>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
