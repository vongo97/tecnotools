import { NextResponse, connection } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  await connection();
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');

    if (!productId) {
      return NextResponse.json({ error: 'Falta el parámetro productId' }, { status: 400 });
    }

    // Buscar el producto en la base de datos para obtener su enlace de afiliado
    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: { affiliateLink: true },
    });

    if (!product) {
      return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });
    }

    // Capturar metadatos del click
    const userAgent = request.headers.get('user-agent') || undefined;
    const referrer = request.headers.get('referer') || undefined;
    const utmSource = searchParams.get('utm_source') || undefined;
    const utmMedium = searchParams.get('utm_medium') || undefined;
    const utmCampaign = searchParams.get('utm_campaign') || undefined;

    // Registrar el clic en la base de datos de manera asíncrona sin bloquear la redirección
    prisma.affiliateClick.create({
      data: {
        productId,
        userAgent,
        referrer,
        utmSource,
        utmMedium,
        utmCampaign,
      },
    }).catch(err => {
      console.error('Error al registrar click en DB:', err);
    });

    // Redirigir al enlace de afiliado real (307 redirección temporal)
    return NextResponse.redirect(new URL(product.affiliateLink), 307);
  } catch (error) {
    console.error('Error en API de tracking:', error);
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
