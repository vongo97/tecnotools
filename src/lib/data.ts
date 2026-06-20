import { prisma } from './prisma';

export async function getCategories() {
  'use cache';
  return prisma.category.findMany({
    orderBy: { name: 'asc' },
  });
}

export async function getCategoryBySlug(slug: string) {
  'use cache';
  if (!slug) return null;
  return prisma.category.findUnique({
    where: { slug },
  });
}

export async function getProductsByCategory(categoryId: string) {
  'use cache';
  return prisma.product.findMany({
    where: { categoryId, status: 'published' },
    orderBy: { rating: 'desc' },
  });
}

export async function getFeaturedProducts() {
  'use cache';
  return prisma.product.findMany({
    where: { isFeatured: true, status: 'published' },
    include: { category: true },
    orderBy: { rating: 'desc' },
  });
}

export async function getProductBySlug(slug: string) {
  'use cache';
  if (!slug) return null;
  return prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });
}

export async function getAllProducts() {
  'use cache';
  return prisma.product.findMany({
    where: { status: 'published' },
    include: { category: true },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getBestOfListBySlug(slug: string) {
  'use cache';
  if (!slug) return null;
  const list = await prisma.bestOfList.findUnique({
    where: { slug },
  });

  if (!list) return null;

  // Obtener los productos correspondientes
  const products = await prisma.product.findMany({
    where: {
      id: { in: list.productIds },
      status: 'published',
    },
    include: { category: true },
  });

  // Ordenar los productos en memoria para que coincidan con el orden de list.productIds
  const orderedProducts = list.productIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => !!p);

  return {
    ...list,
    products: orderedProducts,
  };
}

export async function getBestOfLists() {
  'use cache';
  return prisma.bestOfList.findMany({
    orderBy: { createdAt: 'desc' },
  });
}
