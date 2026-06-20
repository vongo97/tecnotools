import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { pagePath, utmSource, utmMedium, utmCampaign } = body;

    if (!pagePath) {
      return NextResponse.json({ error: 'Falta el parámetro pagePath' }, { status: 400 });
    }

    const view = await prisma.pageView.create({
      data: {
        pagePath,
        utmSource: utmSource || null,
        utmMedium: utmMedium || null,
        utmCampaign: utmCampaign || null,
      },
    });

    return NextResponse.json({ success: true, view }, { status: 201 });
  } catch (error) {
    console.error('Error registrando PageView:', error);
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
