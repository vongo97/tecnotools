import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, source, interest, utmSource, utmMedium, utmCampaign } = body;

    if (!email) {
      return NextResponse.json({ error: 'El email es requerido' }, { status: 400 });
    }

    const lead = await prisma.lead.create({
      data: {
        email,
        source: source || 'direct',
        interest: interest || null,
        utmSource: utmSource || null,
        utmMedium: utmMedium || null,
        utmCampaign: utmCampaign || null,
      },
    });

    // Enviar email de bienvenida asíncronamente con Resend REST API si la API key existe
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: 'TecnoTools <onboarding@resend.dev>',
          to: [email],
          subject: '📥 ¡Aquí tienes tu Guía Tecnológica 2026! - TecnoTools',
          html: `
            <div style="font-family: sans-serif; max-w: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded: 12px;">
              <h2 style="color: #059669; margin-bottom: 10px;">¡Gracias por unirte a TecnoTools!</h2>
              <p style="font-size: 16px; color: #334155; line-height: 1.5;">
                Te confirmamos tu suscripción. Como lo prometimos, aquí tienes el acceso para descargar tu guía de productividad.
              </p>
              <div style="margin: 25px 0;">
                <a href="http://localhost:3000/docs/guia-productividad-2026.pdf" style="background-color: #059669; color: white; padding: 12px 24px; font-weight: bold; border-radius: 8px; text-decoration: none; display: inline-block;">
                  Descargar Guía en PDF
                </a>
              </div>
              <p style="font-size: 12px; color: #94a3b8; line-height: 1.5; border-top: 1px solid #f1f5f9; pt: 15px; margin-top: 20px;">
                Recibirás alertas semanales con las mejores herramientas del nicho. Puedes darte de baja en cualquier momento con un clic.
              </p>
            </div>
          `,
        }),
      }).then(async (res) => {
        if (!res.ok) {
          const errData = await res.json();
          console.error('Error al enviar correo con Resend:', errData);
        } else {
          console.log('Correo de lead magnet enviado exitosamente a:', email);
        }
      }).catch((err) => {
        console.error('Error de conexión con Resend:', err);
      });
    }

    return NextResponse.json({ success: true, lead }, { status: 201 });
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2002') {
      // Código de Prisma para violación de constraint (email duplicado)
      return NextResponse.json({ success: true, message: 'Ya estabas suscrito' }, { status: 200 });
    }
    console.error('Error guardando lead:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
