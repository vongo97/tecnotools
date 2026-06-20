# Estado y roadmap de TecnoTools

Este documento resume el estado actual del proyecto despues de la primera implementacion y define el camino recomendado para las siguientes fases.

## 1. Estado actual: Fase 1 completada

TecnoTools ya cuenta con una base monetizable y SEO usando:

- Next.js 16;
- React 19;
- Tailwind CSS v4;
- Prisma;
- PostgreSQL en Neon.

## 2. Base de datos

Se implemento una estructura orientada al negocio de afiliados:

- `Category`: categorias del catalogo.
- `Product`: fichas de productos/herramientas.
- `AffiliateClick`: metricas de clics hacia ofertas.
- `Lead`: captacion de emails.

Tambien existe un script de seed con productos y herramientas tecnologicas iniciales, incluyendo ejemplos como Logitech MX Master 3S, Sony WH-1000XM4, Keychron K2, Notion AI y ChatGPT Plus.

## 3. SEO y paginas publicas

Rutas implementadas o preparadas:

- `/`: home de descubrimiento.
- `/categorias/[slug]`: paginas indexables por categoria con breadcrumbs y FAQPage.
- `/productos/[slug]`: paginas de decision de compra con pros, contras, especificaciones y alternativas relacionadas.
- `/comparativas/[slug]`: comparativas dinamicas tipo `[producto-a]-vs-[producto-b]`.
- `/sitemap.xml`: sitemap dinamico generado desde las rutas publicas.

Las paginas de producto incluyen marcado estructurado `Product` en JSON-LD.

## 4. Monetizacion implementada

### Tracking de clics afiliados

Los enlaces de oferta pasan por `/api/affiliate-clicks`.

El endpoint registra datos utiles antes de redirigir:

- fecha;
- user agent;
- referer;
- UTMs disponibles;
- producto asociado.

La redireccion usa `307` hacia el enlace de afiliado real.

### Captacion de leads

Existen componentes interactivos para capturar emails:

- `LeadForm`;
- `ExitIntent`.

La API `/api/leads` guarda emails y UTMs ocultos desde la URL de navegacion.

### Aviso legal de afiliados

El sitio incluye aviso de afiliados visible en el footer global para transparencia con usuarios y cumplimiento SEO/legal.

## 5. Calidad tecnica

Validaciones reportadas como exitosas:

- `npm run lint`: 0 errores.
- `npx tsc --noEmit`: 0 errores.

## 6. Fase 2: Escalabilidad SEO

Objetivo: aumentar trafico organico y crear mas superficies indexables con intencion de compra.

### 6.1 Paginas de rankings `/mejores/[slug]`

Crear una ruta dinamica para rankings tipo:

- mejores herramientas de productividad;
- mejores gadgets para trabajar desde casa;
- mejores apps para estudiantes;
- mejores herramientas IA para creadores;
- mejores accesorios para setup de escritorio.

Requisitos:

- metadata dinamica;
- JSON-LD `ItemList`;
- enlaces internos a productos y categorias;
- CTAs medibles;
- criterios claros de ordenamiento;
- no inventar ratings, precios ni descuentos.

### 6.2 Escala del catalogo

Agregar mas productos y herramientas del nicho para aumentar cobertura SEO.

Priorizar:

- productos con busquedas de compra;
- herramientas con programas de afiliados;
- comparativas naturales;
- categorias con suficiente volumen;
- productos que puedan agruparse en rankings.

## 7. Fase 3: Automatizacion y administracion

Objetivo: automatizar entrega de valor, medir rendimiento y mejorar conversion.

### 7.1 Email marketing

Integrar un servicio como Resend o Brevo para que la API de leads pueda enviar automaticamente el lead magnet.

Flujo recomendado:

1. Usuario deja email.
2. API valida y guarda lead.
3. Sistema envia email de bienvenida con la guia/promesa.
4. Lead queda marcado con fuente, interes y UTMs.

Evitar enviar emails sin consentimiento claro.

### 7.2 Panel de KPIs `/admin/dashboard`

Crear una interfaz protegida para ver:

- total de leads;
- leads por fuente/UTM;
- total de clics afiliados;
- clics por producto;
- clics por categoria;
- CTR por pagina cuando existan vistas registradas;
- productos con mayor interes.

El panel debe empezar simple y util. No necesita ser un CRM completo.

### 7.3 Mejoras de medicion

Agregar o preparar eventos:

- `product_view`;
- `affiliate_click`;
- `lead_submit`;
- `category_filter`;
- `comparison_cta_click`;
- `best_of_cta_click`.

## 8. Prioridad recomendada siguiente

Orden sugerido:

1. Implementar `/mejores/[slug]`.
2. Agregar `ItemList` JSON-LD y metadata dinamica para rankings.
3. Crear datos semilla para 3 a 5 rankings iniciales.
4. Integrar envio basico de email con Resend o Brevo.
5. Crear `/admin/dashboard` protegido.
6. Escalar catalogo con productos validados.

## 9. Instruccion para agentes

Antes de continuar el desarrollo, leer:

- `AGENTS.md`;
- `affiliate-business-rules.md`;
- `docs/informe-antigravity-afiliados.md`;
- `docs/prompt-inicio-desarrollo-antigravity.md`;
- `docs/estado-y-roadmap.md`;
- skills en `.agents/skills/`.

No reiniciar la estrategia desde cero. La Fase 1 ya esta definida como completada; el trabajo siguiente debe partir de Fase 2 y Fase 3 salvo que el usuario pida revisar o rehacer algo especifico.
