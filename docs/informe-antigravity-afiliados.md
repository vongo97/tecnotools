# Informe para Antigravity: Pagina de ventas por referidos y afiliados

## 1. Objetivo del proyecto

Construir una pagina/directorio que recomiende productos, herramientas o servicios y monetice mediante links de referido, afiliacion y captacion de leads.

La meta no es solo "mostrar productos". La meta real es crear un sistema que:

- atraiga trafico organico desde Google, redes sociales y contenido compartible;
- convierta visitantes en clics hacia ofertas afiliadas;
- capture emails para vender despues a quienes no compran en la primera visita;
- mida que productos, categorias y contenidos generan dinero;
- permita escalar a muchas paginas sin rehacer el sitio manualmente.

## 2. Modelo de negocio recomendado

La pagina debe combinar 3 fuentes de ingreso:

1. Comisiones de afiliado: el usuario hace clic en una oferta y compra en la pagina externa.
2. Leads propios: el usuario deja email o WhatsApp a cambio de una guia, checklist, comparador o alerta de descuentos.
3. Patrocinios futuros: marcas pagan por aparecer como destacadas cuando ya exista trafico comprobable.

Evitar depender de una sola plataforma de afiliados. Usar varios programas reduce riesgo si una cuenta se cierra o cambia comisiones.

Opciones de programas:

- Amazon Afiliados para productos fisicos.
- Hotmart, ClickBank, Digistore24 o similares para infoproductos.
- PartnerStack, Impact, FirstPromoter o programas directos para software/SaaS.
- Programas propios de marcas del nicho.

## 3. Nicho y posicionamiento

La pagina debe tener un nicho concreto. Una pagina generalista tipo "todo en oferta" es mas dificil de posicionar, diferenciar y volver viral.

Recomendacion inicial para TecnoTools:

**"Herramientas, gadgets, software y recursos para trabajar mejor, crear contenido, estudiar, automatizar y mejorar el setup tecnologico."**

Subnichos posibles:

- Gadgets de productividad.
- Herramientas IA para emprendedores.
- Software para creadores de contenido.
- Accesorios para setup de escritorio.
- Apps para estudiantes y freelancers.
- Comparativas de herramientas digitales.

## 4. Estructura ideal de la pagina

### Home

Debe funcionar como pagina de descubrimiento y conversion rapida.

Elementos recomendados:

- Hero con una promesa clara: que problema resuelve la pagina.
- Buscador visible.
- Categorias principales.
- Productos destacados.
- Comparativas populares.
- Captura de email con un lead magnet.
- Aviso de afiliados claro y accesible.

### Paginas de categoria

Ejemplos:

- `/categorias/gadgets-productividad`
- `/categorias/herramientas-ia`
- `/categorias/software-creadores`

Cada categoria debe tener:

- titulo optimizado para SEO;
- descripcion corta;
- filtros por precio, uso, rating, tipo de usuario;
- cards de productos;
- bloque de preguntas frecuentes;
- enlaces internos a comparativas y productos relacionados.

### Paginas de producto

Ejemplo:

- `/productos/notion-ai`

Cada producto debe tener:

- nombre claro;
- imagen real o mockup honesto;
- descripcion orientada a beneficios;
- pros y contras;
- para quien sirve;
- para quien no sirve;
- precio aproximado si aplica;
- rating editorial;
- CTA principal "Ver oferta";
- alternativas relacionadas;
- schema `Product` en JSON-LD;
- enlace afiliado con `rel="noopener noreferrer sponsored"` y `target="_blank"`.

### Paginas comparativas

Estas suelen convertir muy bien porque capturan usuarios con intencion de compra.

Ejemplos:

- `/comparativas/notion-vs-clickup`
- `/mejores/herramientas-ia-para-estudiantes`
- `/mejores/gadgets-para-trabajar-desde-casa`

Estructura:

- tabla comparativa;
- ganador por caso de uso;
- recomendaciones segun presupuesto;
- CTA por cada opcion;
- FAQ;
- links internos a reviews individuales.

## 5. Funciones esenciales del MVP

El primer producto debe ser simple, medible y monetizable.

MVP recomendado:

- Home con productos destacados.
- Listado por categorias.
- Pagina individual de producto.
- Busqueda basica.
- Formulario de leads.
- Panel simple para guardar leads en base de datos.
- Tracking de clics de afiliado.
- Sitemap dinamico.
- Metadatos SEO por pagina.
- Aviso legal de afiliados.

No priorizar todavia:

- login de usuarios;
- carrito propio;
- marketplace completo;
- app movil nativa;
- chat complejo;
- comunidad;
- animaciones pesadas.

## 6. Caracteristicas que aumentan ventas

### Confianza

- Divulgacion clara: "Podemos recibir comision si compras desde nuestros enlaces".
- Pros y contras reales.
- Evitar prometer ingresos faciles o resultados garantizados.
- Mostrar fecha de actualizacion de cada review.
- Usar imagenes y datos verificables.

### Conversion

- CTAs visibles y repetidos con moderacion.
- Botones tactiles de minimo 44px de alto.
- Texto de boton orientado a accion: "Ver precio", "Probar gratis", "Ver oferta".
- Tablas comparativas escaneables.
- Resumen rapido arriba de la pagina.
- Recomendaciones por caso de uso: "mejor para estudiantes", "mejor barato", "mejor premium".

### Retencion

- Captura de email con valor real.
- Alertas de descuentos.
- Newsletter semanal con "3 herramientas utiles".
- Favoritos locales o lista guardada.

### SEO

- Una URL indexable por producto.
- Una URL indexable por categoria.
- Una URL indexable por comparativa.
- Titulos unicos.
- Meta descriptions orientadas a CTR.
- Schema.org para productos, reviews, FAQs y breadcrumbs.
- Enlaces internos entre categorias, productos y comparativas.

## 7. Que hace viral a una pagina de afiliados

La viralidad no nace de llenar la pagina con botones. Nace de contenido facil de compartir y de una promesa que la gente quiera reenviar.

Palancas recomendadas:

- Rankings utiles: "Las 7 herramientas IA que si valen la pena".
- Calculadoras: "cuanto tiempo ahorras usando esta herramienta".
- Tests: "que herramienta necesitas segun tu tipo de trabajo".
- Comparadores interactivos.
- Listas descargables.
- Ofertas con urgencia real.
- Contenido visual para TikTok, Reels, Shorts y Pinterest.
- Paginas que respondan preguntas concretas de compra.

Ideas virales para TecnoTools:

- "Arma tu setup ideal segun tu presupuesto".
- "Test: que herramienta IA necesitas para tu negocio".
- "Comparador de herramientas para automatizar tareas".
- "Top herramientas gratis vs pagas para emprendedores".
- "Kit tecnologico para trabajar desde casa por menos de X".

## 8. Arquitectura tecnica recomendada

El proyecto ya usa Next.js, React, Prisma y Tailwind. Mantener esa direccion es razonable.

Regla importante del repo:

- Antes de modificar codigo Next.js, leer la guia relevante en `node_modules/next/dist/docs/`, porque este proyecto usa Next `16.2.9` y puede tener cambios frente a versiones anteriores.

Arquitectura recomendada:

- Next.js App Router para rutas publicas.
- Server Components para paginas SEO.
- Prisma para productos, categorias, leads y eventos de clic.
- Neon/Postgres como base de datos.
- API Routes para leads y tracking.
- Generacion de metadata por pagina.
- Sitemap dinamico.
- Robots.txt controlado.

Modelos de datos sugeridos:

```prisma
model Product {
  id            String   @id @default(cuid())
  slug          String   @unique
  title         String
  description   String
  price         Decimal?
  currency      String?
  image         String
  categoryId    String
  affiliateLink String
  isFeatured    Boolean  @default(false)
  rating        Float?
  specs         Json?
  pros          Json?
  cons          Json?
  status        String   @default("draft")
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model Category {
  id          String   @id @default(cuid())
  slug        String   @unique
  name        String
  description String?
  createdAt   DateTime @default(now())
}

model Lead {
  id        String   @id @default(cuid())
  email     String
  source    String?
  interest  String?
  createdAt DateTime @default(now())
}

model AffiliateClick {
  id        String   @id @default(cuid())
  productId String
  referrer  String?
  utmSource String?
  userAgent String?
  createdAt DateTime @default(now())
}
```

## 9. Analitica y metricas clave

Sin medicion, la pagina no puede mejorar.

Medir:

- visitas por pagina;
- clics en CTAs;
- CTR por producto;
- leads capturados;
- conversion de visitante a lead;
- conversion de visitante a clic afiliado;
- productos mas clicados;
- categorias con mayor intencion;
- posicion SEO por keyword;
- ingresos por programa de afiliados.

Eventos minimos:

- `product_view`
- `affiliate_click`
- `lead_submit`
- `category_filter`
- `comparison_cta_click`

## 10. Buenas practicas legales y SEO

Antigravity debe respetar estas reglas siempre:

- Todo enlace afiliado debe usar `target="_blank"` y `rel="noopener noreferrer sponsored"`.
- La pagina debe incluir aviso de afiliados visible o enlazado desde footer.
- No usar resenas falsas.
- No inventar precios, descuentos, garantias o comisiones.
- No prometer ingresos pasivos garantizados.
- Marcar contenido patrocinado cuando aplique.
- No ocultar redirecciones sospechosas.
- No usar tecnicas de spam SEO.

Texto sugerido para disclosure:

> Algunos enlaces pueden ser de afiliado. Si compras desde ellos, podemos recibir una comision sin costo adicional para ti. Recomendamos solo productos que consideramos utiles para el objetivo de esta pagina.

## 11. Roadmap por fases

### Fase 1: Base monetizable

- Crear estructura de datos de productos/categorias.
- Crear home, categorias y pagina de producto.
- Implementar tracking de clics.
- Crear formulario de leads.
- Agregar disclosure de afiliados.
- Agregar metadata SEO basica.

### Fase 2: Contenido que posiciona

- Crear paginas de comparativas.
- Crear seccion de "mejores herramientas para X".
- Agregar FAQ schema.
- Generar sitemap dinamico.
- Crear 20-50 productos iniciales.

### Fase 3: Conversion y automatizacion

- Lead magnet.
- Secuencia de emails.
- Alertas de descuentos.
- Dashboard simple de productos y clicks.
- Tests o calculadoras interactivas.

### Fase 4: Escala

- Panel admin completo.
- Importacion desde CSV o Google Sheets.
- AB testing de CTAs.
- Segmentacion de usuarios.
- Paginas programaticas por keyword.
- Patrocinios y productos destacados pagados.

## 12. Skills/instrucciones para Antigravity

Estas skills no son plugins obligatorios. Son instrucciones operativas para que Antigravity trabaje el proyecto con criterio.

### Skill: Estratega de afiliados

Objetivo:

- Convertir cada funcionalidad en una palanca de trafico, confianza, conversion o retencion.

Reglas:

- Antes de construir una pagina, definir su intencion: informar, comparar, vender o capturar lead.
- Cada producto debe tener CTA, beneficio principal, pros/contras y categoria.
- Priorizar contenido con intencion de compra: "mejor", "comparativa", "precio", "alternativa", "review".
- No agregar funciones decorativas si no ayudan a conversion, SEO o retencion.

Checklist:

- La pagina tiene CTA claro.
- La pagina tiene disclosure si hay afiliados.
- La pagina responde una pregunta concreta del usuario.
- La pagina enlaza a otras paginas relacionadas.

### Skill: Arquitecto SEO programatico

Objetivo:

- Crear estructura indexable y escalable.

Reglas:

- Cada producto, categoria y comparativa debe tener URL unica.
- Cada pagina debe tener `title`, `description`, Open Graph y canonical.
- Agregar JSON-LD cuando aplique.
- Crear enlaces internos entre productos, categorias y comparativas.
- Evitar contenido duplicado.

Checklist:

- URL limpia y estable.
- H1 unico.
- Metadata unica.
- Breadcrumbs.
- Sitemap actualizado.

### Skill: Disenador de conversion

Objetivo:

- Aumentar clics de afiliado y leads sin danar confianza.

Reglas:

- CTA visible arriba del fold y despues de secciones clave.
- Botones con alto contraste y minimo 44px de alto.
- Tablas comparativas en mobile deben ser legibles.
- Mostrar beneficios antes que caracteristicas.
- Usar "mejor para..." en vez de rankings vacios.

Checklist:

- CTA principal visible.
- Pros/contras claros.
- Comparacion facil de escanear.
- Formulario de lead con propuesta de valor concreta.

### Skill: Ingeniero Next.js del proyecto

Objetivo:

- Implementar sin romper convenciones del repo.

Reglas:

- Leer `AGENTS.md` antes de editar.
- Leer docs relevantes de `node_modules/next/dist/docs/` antes de tocar APIs de Next.
- Mantener TypeScript estricto.
- Preferir Server Components para paginas SEO.
- Usar Prisma para persistencia.
- No exponer secretos del `.env`.
- Ejecutar `npm run lint` y `npx tsc --noEmit` despues de cambios relevantes.

Checklist:

- Codigo tipado.
- Sin links afiliados inseguros.
- Sin errores de lint/typecheck.
- Metadata y rutas funcionando.

### Skill: Analista de monetizacion

Objetivo:

- Medir que genera ingresos y optimizar.

Reglas:

- Todo CTA afiliado debe registrar evento antes de redirigir.
- Guardar producto, fecha, referrer y UTM cuando sea posible.
- Crear reportes por producto y categoria.
- Optimizar segun CTR y conversion, no segun gusto visual.

Checklist:

- Evento `affiliate_click` registrado.
- Leads con fuente.
- Productos ordenables por rendimiento.
- UTM preservados.

## 13. Prompt maestro para Antigravity

Usar el prompt completo en `docs/prompt-inicio-desarrollo-antigravity.md` al iniciar tareas grandes.

Ese archivo contiene el contexto de negocio, orden de lectura, roles, restricciones, rutas recomendadas, metricas, entregables y criterio de exito para la primera fase de desarrollo.

## 14. Decision recomendada

El mejor camino es construir primero un directorio especializado de herramientas tecnologicas con paginas SEO de producto, categoria y comparativa. Luego agregar captacion de leads y tracking. La viralidad debe buscarse con comparadores, tests, rankings utiles y contenido corto reutilizable en redes, no solo con una landing bonita.

La primera version debe responder esta pregunta:

**"Que herramienta o producto tecnologico me conviene comprar/probar segun mi necesidad, presupuesto y contexto?"**

Si la pagina responde eso mejor que una busqueda generica en Google, tiene opciones reales de posicionar, compartirse y vender.
