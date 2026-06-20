import { NextResponse, connection } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  await connection();
  try {
    // Protección simple del token
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');
    const adminToken = process.env.ADMIN_TOKEN || 'admin123'; // Token por defecto para local

    if (!token || token !== adminToken) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    // 1. Métricas globales
    const totalViews = await prisma.pageView.count();
    const totalLeads = await prisma.lead.count();
    const totalClicks = await prisma.affiliateClick.count();

    const globalCtr = totalViews > 0 ? (totalClicks / totalViews) * 100 : 0;

    // 2. Clics por Producto (con títulos)
    const clicksByProductRaw = await prisma.affiliateClick.groupBy({
      by: ['productId'],
      _count: {
        id: true,
      },
    });

    const products = await prisma.product.findMany({
      select: { id: true, title: true, price: true, category: { select: { name: true } } },
    });

    const clicksByProduct = clicksByProductRaw.map((group: { productId: string; _count: { id: number } }) => {
      const prod = products.find((p) => p.id === group.productId);
      return {
        id: group.productId,
        title: prod?.title || 'Producto Eliminado',
        category: prod?.category.name || 'N/A',
        price: prod?.price ? Number(prod.price) : 0,
        clicks: group._count.id,
      };
    }).sort((a, b) => b.clicks - a.clicks);

    // 3. Leads por Fuente e Interés
    const leadsBySource = await prisma.lead.groupBy({
      by: ['source'],
      _count: {
        id: true,
      },
    });

    const leadsByInterest = await prisma.lead.groupBy({
      by: ['interest'],
      _count: {
        id: true,
      },
    });

    // 4. Tráfico agrupado por página (Top Páginas)
    const viewsByPage = await prisma.pageView.groupBy({
      by: ['pagePath'],
      _count: {
        id: true,
      },
      orderBy: {
        _count: {
          id: 'desc',
        },
      },
      take: 10,
    });

    // 5. Tráfico por UTM Source (Canales de Adquisición)
    const viewsByUtmSource = await prisma.pageView.groupBy({
      by: ['utmSource'],
      _count: {
        id: true,
      },
      orderBy: {
        _count: {
          id: 'desc',
        },
      },
    });

    // 6. Tendencia de visitas últimas 7 días
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const viewsLastSevenDaysRaw = await prisma.pageView.findMany({
      where: {
        createdAt: {
          gte: sevenDaysAgo,
        },
      },
      select: {
        createdAt: true,
      },
    });

    // Agrupar visitas por fecha simple (YYYY-MM-DD)
    const trendMap: { [key: string]: number } = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      trendMap[dateStr] = 0;
    }

    viewsLastSevenDaysRaw.forEach((v) => {
      const dateStr = v.createdAt.toISOString().split('T')[0];
      if (trendMap[dateStr] !== undefined) {
        trendMap[dateStr]++;
      }
    });

    const trafficTrend = Object.keys(trendMap).map((date) => ({
      date,
      views: trendMap[date],
    }));

    return NextResponse.json({
      success: true,
      summary: {
        totalViews,
        totalLeads,
        totalClicks,
        globalCtr: Number(globalCtr.toFixed(2)),
      },
      clicksByProduct,
      leadsBySource: leadsBySource.map(g => ({ source: g.source || 'direct', count: g._count.id })),
      leadsByInterest: leadsByInterest.map(g => ({ interest: g.interest || 'general', count: g._count.id })),
      viewsByPage: viewsByPage.map(g => ({ path: g.pagePath, count: g._count.id })),
      viewsByUtmSource: viewsByUtmSource.map(g => ({ source: g.utmSource || 'orgánico', count: g._count.id })),
      trafficTrend,
    });
  } catch (error) {
    console.error('Error calculando estadísticas del admin:', error);
    return NextResponse.json({ error: 'Error interno de servidor' }, { status: 500 });
  }
}
