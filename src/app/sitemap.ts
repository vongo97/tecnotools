import { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'http://localhost:3000'; // Reemplazar con URL de producción en despliegue

  // Obtener categorías de la base de datos
  const categories = await prisma.category.findMany({
    select: { slug: true, updatedAt: true },
  });

  // Obtener productos de la base de datos
  const products = await prisma.product.findMany({
    where: { status: 'published' },
    select: { slug: true, categoryId: true, updatedAt: true },
  });

  // Obtener rankings (BestOfList) de la base de datos
  const bestOfLists = await prisma.bestOfList.findMany({
    select: { slug: true, updatedAt: true },
  });

  const sitemapEntries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ];

  // Añadir categorías
  categories.forEach((cat) => {
    sitemapEntries.push({
      url: `${baseUrl}/categorias/${cat.slug}`,
      lastModified: cat.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  });

  // Añadir rankings
  bestOfLists.forEach((list) => {
    sitemapEntries.push({
      url: `${baseUrl}/mejores/${list.slug}`,
      lastModified: list.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  });

  // Añadir productos
  products.forEach((prod) => {
    sitemapEntries.push({
      url: `${baseUrl}/productos/${prod.slug}`,
      lastModified: prod.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  });

  // Generar comparativas cruzadas dinámicamente por categoría
  // Agrupar productos por categoryId
  const productsByCategory: { [key: string]: typeof products } = {};
  products.forEach((prod) => {
    if (!productsByCategory[prod.categoryId]) {
      productsByCategory[prod.categoryId] = [];
    }
    productsByCategory[prod.categoryId].push(prod);
  });

  // Crear comparativas dinámicas tipo: productoA-vs-productoB
  Object.values(productsByCategory).forEach((categoryProds) => {
    if (categoryProds.length < 2) return;

    for (let i = 0; i < categoryProds.length; i++) {
      for (let j = i + 1; j < categoryProds.length; j++) {
        const prodA = categoryProds[i];
        const prodB = categoryProds[j];

        sitemapEntries.push({
          url: `${baseUrl}/comparativas/${prodA.slug}-vs-${prodB.slug}`,
          lastModified: prodA.updatedAt > prodB.updatedAt ? prodA.updatedAt : prodB.updatedAt,
          changeFrequency: 'monthly',
          priority: 0.6,
        });
      }
    }
  });

  return sitemapEntries;
}
