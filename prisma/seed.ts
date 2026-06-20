import 'dotenv/config';
import { prisma } from '../src/lib/prisma';

async function main() {
  console.log('Iniciando seed de la base de datos...');

  // Limpiar base de datos
  await prisma.pageView.deleteMany({});
  await prisma.bestOfList.deleteMany({});
  await prisma.affiliateClick.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.lead.deleteMany({});

  console.log('Base de datos limpiada.');

  // Crear Categorías
  const catIA = await prisma.category.create({
    data: {
      slug: 'herramientas-ia',
      name: 'Herramientas IA',
      description: 'Las mejores herramientas basadas en Inteligencia Artificial para automatizar tu flujo de trabajo y disparar tu creatividad.',
    },
  });

  const catGadgets = await prisma.category.create({
    data: {
      slug: 'gadgets-productividad',
      name: 'Gadgets de Productividad',
      description: 'Dispositivos físicos y accesorios diseñados para optimizar tu espacio de trabajo y mejorar tu enfoque diario.',
    },
  });

  const catSoftware = await prisma.category.create({
    data: {
      slug: 'software-creadores',
      name: 'Software para Creadores',
      description: 'Plataformas, editores y suites esenciales para crear, editar y distribuir contenido digital de manera profesional.',
    },
  });

  console.log('Categorías creadas.');

  // Crear Productos
  const p1 = await prisma.product.create({
    data: {
      slug: 'sony-wh-1000xm4',
      title: 'Sony WH-1000XM4 Auriculares Inalámbricos',
      description: 'Auriculares circumaurales de diadema cerrados con cancelación de ruido activa líder del sector, hasta 30 horas de autonomía y control táctil inteligente. Perfecto para trabajar concentrado desde cualquier lugar.',
      price: 278.00,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      categoryId: catGadgets.id,
      affiliateLink: 'https://amazon.com/dp/B08C5FMDBX',
      isFeatured: true,
      rating: 4.8,
      specs: ['Cancelación de Ruido Activa ANC', 'Batería hasta 30 horas', 'Sensor de proximidad inteligente', 'Conexión bluetooth multipunto'],
      pros: ['Cancelación de ruido líder en el mercado', 'Comodidad excepcional para largas jornadas', 'Sonido rico y personalizable'],
      cons: ['No son resistentes al agua', 'El micrófono integrado es mejorable para llamadas'],
    },
  });

  const p2 = await prisma.product.create({
    data: {
      slug: 'keychron-k2',
      title: 'Keychron K2 Teclado Mecánico Inalámbrico',
      description: 'Teclado mecánico retroiluminado compacto del 75% con interruptores mecánicos Gateron. Ofrece compatibilidad total con Mac y Windows y conecta hasta 3 dispositivos vía Bluetooth.',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80',
      categoryId: catGadgets.id,
      affiliateLink: 'https://amazon.com/dp/B07QBPDWLS',
      isFeatured: false,
      rating: 4.6,
      specs: ['Distribución compacta del 75%', 'Retroiluminación RGB ajustable', 'Conectividad Dual (Bluetooth / USB-C)', 'Batería recargable de 4000mAh'],
      pros: ['Sensación táctil de escritura sobresaliente', 'Batería de larga duración', 'Teclas adicionales para Mac y Windows'],
      cons: ['Perfil algo alto, puede requerir reposamuñecas', 'El software de remapeo es limitado'],
    },
  });

  const p3 = await prisma.product.create({
    data: {
      slug: 'logitech-mx-master-3s',
      title: 'Logitech MX Master 3S Ratón Ergonómico',
      description: 'Ratón ergonómico avanzado de alta precisión con sensor de 8000 DPI que funciona sobre cristal. Cuenta con clics un 90% más silenciosos y la revolucionaria rueda electromagnética MagSpeed.',
      price: 99.99,
      image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=600&q=80',
      categoryId: catGadgets.id,
      affiliateLink: 'https://amazon.com/dp/B09HM94VDS',
      isFeatured: true,
      rating: 4.9,
      specs: ['Sensor óptico de 8000 DPI', 'Clics un 90% más silenciosos', 'Rueda MagSpeed ultra rápida', 'Conexión Flow para usar en varios PCs'],
      pros: ['Ergonomía perfecta que previene fatiga', 'Desplazamiento ultrarrápido y preciso', 'Botones altamente personalizables'],
      cons: ['Es de tamaño grande, no ideal para manos pequeñas', 'Solo disponible para diestros'],
    },
  });

  const p4 = await prisma.product.create({
    data: {
      slug: 'notion-ai',
      title: 'Notion AI Asistente Integrado',
      description: 'El poder de la inteligencia artificial directamente integrado en tu espacio de trabajo de Notion. Escribe, resume, edita y organiza tus notas de forma automática y con un solo clic.',
      price: 10.00,
      image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
      categoryId: catIA.id,
      affiliateLink: 'https://notion.so',
      isFeatured: true,
      rating: 4.7,
      specs: ['Generador de textos y lluvias de ideas', 'Resúmenes automáticos de páginas', 'Corrección de tono y traducción', 'Búsqueda inteligente Q&A'],
      pros: ['Acceso inmediato sin cambiar de pestaña', 'Ideal para resumir bases de conocimiento', 'Excelente soporte de español'],
      cons: ['Requiere suscripción activa a Notion', 'No es un motor de búsqueda web en tiempo real'],
    },
  });

  const p5 = await prisma.product.create({
    data: {
      slug: 'chatgpt-plus',
      title: 'ChatGPT Plus Suscripción Premium',
      description: 'El plan de pago que otorga acceso prioritario a los modelos más avanzados de OpenAI. Incluye GPT-4, herramientas de análisis de datos, navegación web y generación de imágenes con DALL-E.',
      price: 20.00,
      image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80',
      categoryId: catIA.id,
      affiliateLink: 'https://chat.openai.com',
      isFeatured: true,
      rating: 4.9,
      specs: ['Acceso exclusivo a modelos GPT-4', 'Generador de imágenes DALL-E integrado', 'Creación de Custom GPTs personalizados', 'Ejecución de código en Python'],
      pros: ['Capacidad analítica y razonamiento superior', 'Respuestas inmediatas sin esperas', 'Ecosistema de extensiones muy maduro'],
      cons: ['Suscripción mensual fija de $20 USD', 'La interfaz web puede experimentar caídas bajo mucha carga'],
    },
  });

  await prisma.product.create({
    data: {
      slug: 'canva-pro',
      title: 'Canva Pro Kit de Diseño Profesional',
      description: 'Acceso ilimitado a plantillas premium, fotos, videos y herramientas mágicas de diseño inteligente. La solución definitiva para creadores de contenido y pequeños negocios.',
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80',
      categoryId: catSoftware.id,
      affiliateLink: 'https://canva.com',
      isFeatured: false,
      rating: 4.8,
      specs: ['Millones de activos y plantillas premium', 'Kit de marca para logos y colores', 'Redimensionamiento mágico de diseños', 'Eliminador automático de fondos'],
      pros: ['Curva de aprendizaje extremadamente rápida', 'Resultados profesionales en minutos', 'Herramientas de colaboración integradas'],
      cons: ['Exportación limitada en formatos vectoriales profesionales', 'Menos libertad creativa que Photoshop/Illustrator'],
    },
  });

  console.log('Productos creados.');

  // Crear Listas "Best Of" (Rankings)
  await prisma.bestOfList.create({
    data: {
      slug: 'mejores-herramientas-ia',
      title: 'Las Mejores Herramientas de Inteligencia Artificial para Ahorrar Tiempo',
      description: 'El mercado de la Inteligencia Artificial está saturado de promesas. En este ranking numerado evaluamos las suites más sólidas de 2026 que realmente aportan valor a tu negocio diario.',
      productIds: [p5.id, p4.id], // ChatGPT Plus y Notion AI
    },
  });

  await prisma.bestOfList.create({
    data: {
      slug: 'mejores-gadgets-productividad',
      title: 'Los Mejores Gadgets de Productividad para tu Setup de Escritorio',
      description: 'Pasamos más de 8 horas al día sentados frente a una pantalla. Optimizar tus periféricos no es un lujo, es una inversión en tu salud y tu velocidad de trabajo. Aquí tienes los ganadores.',
      productIds: [p3.id, p1.id, p2.id], // Logitech MX Master 3S, Sony WH-1000XM4, Keychron K2
    },
  });

  console.log('Listados BestOfList creados.');

  // Crear algunos registros simulados de clics y vistas para que el Dashboard inicial tenga datos
  await prisma.pageView.createMany({
    data: [
      { pagePath: '/', createdAt: new Date(Date.now() - 3600000 * 24 * 3) },
      { pagePath: '/', createdAt: new Date(Date.now() - 3600000 * 24 * 2) },
      { pagePath: '/', createdAt: new Date(Date.now() - 3600000 * 24 * 1) },
      { pagePath: '/productos/sony-wh-1000xm4' },
      { pagePath: '/productos/logitech-mx-master-3s' },
      { pagePath: '/productos/logitech-mx-master-3s' },
      { pagePath: '/categorias/herramientas-ia' },
      { pagePath: '/mejores/mejores-herramientas-ia' },
    ],
  });

  await prisma.affiliateClick.createMany({
    data: [
      { productId: p3.id, utmSource: 'home', createdAt: new Date(Date.now() - 3600000 * 12) },
      { productId: p3.id, utmSource: 'product_page', createdAt: new Date(Date.now() - 3600000 * 6) },
      { productId: p1.id, utmSource: 'home', createdAt: new Date(Date.now() - 3600000 * 2) },
    ],
  });

  console.log('Datos analíticos simulados creados.');
  console.log('¡Seed completado exitosamente!');
}

main()
  .catch((e) => {
    console.error('Error durante el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
