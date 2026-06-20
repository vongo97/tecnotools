# Hoja de Ruta de Escalabilidad: Directorio de Afiliados

Este documento detalla el paso a paso técnico y estratégico para implementar los Pilares A (Captación de Leads) y B (SEO Programático) descritos en el plan estratégico, evolucionando la aplicación de una SPA estática a un ecosistema dinámico generador de ingresos.

---

## FASE 1: Pilar A - Captación y Nutrición de Leads (Construcción de Base de Datos)

El objetivo es no perder a los visitantes que no compran inmediatamente, capturando su email a cambio de contenido de valor.

### Paso 1.1: Creación del Lead Magnet
1. Desarrollar un recurso de alto valor relacionado con el nicho. Ejemplos:
   * *PDF: "Top 10 Gadgets de Productividad que duplicarán tu rendimiento en 2026."*
   * *Plantilla: "Checklist para construir el Setup de Escritorio Perfecto."*
2. Alojar el archivo en un servicio en la nube (Google Drive, AWS S3) asegurando que el enlace sea de solo lectura.

### Paso 1.2: Implementación del Formulario en la SPA
1. Integrar un proveedor de Email Marketing que ofrezca API o formularios incrustables (ej. Mailchimp, ActiveCampaign, o Brevo).
2. Modificar `index.html` para incluir un Pop-up con intención de salida (Exit-Intent) o una sección destacada debajo del *Hero Section* ofreciendo el Lead Magnet.
3. Usar estilos alineados al proyecto (Tailwind, botones Esmeralda).

### Paso 1.3: Automatización del Flujo (Workflow)
1. Configurar una automatización básica en el proveedor de email:
   * **Trigger:** El usuario se suscribe a la lista "Newsletter Directorio".
   * **Acción 1:** Enviar email inmediato de bienvenida entregando el Lead Magnet.
   * **Acción 2 (Retraso de 3 días):** Enviar email con el "Top 3 de ofertas exclusivas" usando links de afiliado.
   * **Acción 3 (Retraso de 7 días):** Enviar contenido de valor (tips de uso) seguido de una recomendación de compra premium.

---

## FASE 2: Pilar B - SEO Programático y Contenido Dinámico

El objetivo es posicionar cientos de páginas de productos y categorías en Google sin tener que escribirlas manualmente una por una.

### Paso 2.1: Migración de Datos (De Local a Headless CMS)
1. Extraer el array estático de `index.html` (`const products = [...]`) y migrarlo a un Headless CMS gratuito o económico (ej. Strapi, Contentful, o simplemente una hoja de cálculo en Google Sheets mediante una API como SheetDB).
2. Esto permitirá a personal no técnico añadir o editar productos sin tocar el código fuente.

### Paso 2.2: Generación de Sitios Estáticos (SSG)
1. Para tener SEO real, el contenido no puede depender únicamente de que el navegador renderice el JavaScript (como ocurre ahora).
2. Migrar la arquitectura de vanilla HTML/JS a un framework moderno de generación estática (SSG) como **Astro** o **Next.js**.
   * *Recomendación:* **Astro** es ideal para directorios de afiliados rápidos porque envía cero JavaScript innecesario al cliente.
3. Configurar rutas dinámicas (`/producto/[id].astro`) que consuman la API del CMS y generen una página HTML por cada producto en el momento del "build".

### Paso 2.3: SEO Técnico y Marcado Schema
1. **Meta Etiquetas Dinámicas:** Asegurar que cada página generada tenga un `<title>` único (ej. "Comprar [Nombre del Producto] al Mejor Precio") y una `<meta description>` optimizada para CTR (Click-Through Rate).
2. **Schema.org:** Inyectar JSON-LD en el `<head>` de cada página de producto usando el tipo `Product`.
   ```json
   {
     "@context": "https://schema.org/",
     "@type": "Product",
     "name": "{{ product.title }}",
     "image": "{{ product.image }}",
     "description": "{{ product.description }}",
     "offers": {
       "@type": "Offer",
       "priceCurrency": "USD",
       "price": "{{ product.price }}",
       "availability": "https://schema.org/InStock",
       "url": "{{ product.affiliateLink }}"
     }
   }
   ```
3. **Sitemap.xml Dinámico:** Generar automáticamente un sitemap que incluya todas las URLs de productos y enviarlo a Google Search Console para asegurar la indexación inmediata.

---

## Notas de Implementación
*   Al ejecutar estas fases, el archivo `affiliate-business-rules.md` siempre debe servir como guía de revisión de código.
*   Ninguna actualización de la Fase 2 debe romper el sistema de "Favoritos", el cual deberá migrarse de manipular el DOM en Vanilla JS a usar la gestión de estado del nuevo framework (ej. stores en Astro o React Context).
