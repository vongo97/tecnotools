---
name: "Reglas de Negocio: Directorio de Afiliados"
description: "Directrices estrictas para el desarrollo, monetización y escalado del directorio de productos de marketing de afiliados."
---

# Reglas Maestras del Directorio de Afiliados

Este archivo contiene el conjunto de instrucciones (Skill) que todo agente o desarrollador debe seguir estrictamente al modificar, escalar o mantener este proyecto. El objetivo principal de este proyecto es la **monetización a través de marketing de afiliados y captación de leads**, no solo ser una galería estática.

## 1. Reglas de Diseño y Experiencia de Usuario (UI/UX)
- **CTAs (Call to Action) Prominentes:** Todos los botones de compra o "Ver Oferta" deben tener colores de alto contraste (ej. Esmeralda/Naranja) frente al resto de la interfaz. Su tamaño debe ser lo suficientemente grande para ser fácilmente tocable en dispositivos móviles (mínimo 44x44px).
- **Rendimiento (Core Web Vitals):** El tiempo de carga afecta el SEO y la conversión. Las imágenes deben cargarse siempre con tamaños optimizados, atributo `loading="lazy"` para aquellas por debajo del fold, y con su `width` y `height` definidos.
- **Trust Badges (Insignias de Confianza):** Mostrar siempre valoraciones (estrellas) e insignias de "Destacado" o "Verificado". El usuario debe sentir seguridad al hacer clic.

## 2. Reglas Estrictas de Enlazado (Outbound Links)
- **Seguridad y Rastreo:** Todo enlace que dirija a una oferta de afiliado (Amazon, ClickBank, etc.) **DEBE** obligatoriamente llevar los atributos:
  ```html
  <a href="..." target="_blank" rel="noopener noreferrer sponsored">
  ```
  El atributo `sponsored` es crucial para cumplir con las directrices de Google sobre enlaces de afiliación y evitar penalizaciones SEO.
- **Transparencia (FTC Guidelines):** El banner de "Divulgación de Afiliados" debe permanecer visible o fácilmente accesible (ej. en el pie de página) en todas las páginas generadas en el futuro.

## 3. Reglas de Escalabilidad de Datos (Data Structure)
Si en el futuro se pasa de un array en memoria (SPA) a un CMS Headless, una base de datos o un archivo JSON externo, la estructura del producto debe ser inmutablemente compatible con el siguiente esquema para asegurar la generación de Rich Snippets (Schema.org):
- `id` (String: unique)
- `title` (String: claro y enfocado en la keyword principal)
- `description` (String: copy persuasivo, resaltando beneficios)
- `price` (Number)
- `image` (URL)
- `category` (String)
- `affiliateLink` (URL)
- `isFeatured` (Boolean)
- `rating` (Number: 1.0 - 5.0)
- `specs` (Array de Strings: 3-4 viñetas clave)

## 4. Reglas para Futuras Funcionalidades (Roadmap Seguro)
Cualquier función nueva debe alinearse con la adquisición o retención de usuarios:
- **No añadir funciones vacías:** No agregar widgets, chats o animaciones pesadas a menos que tengan el objetivo de captar el email del usuario o redirigirlo a una oferta.
- **Enfoque en PWA:** Si se requiere una experiencia móvil nativa, el primer paso SIEMPRE será configurar la SPA como una PWA (Progressive Web App) añadiendo un `manifest.json` y un `service worker`, evitando el desarrollo de apps nativas en las primeras fases de monetización.
- **Prioridad SEO:** Antes de agregar una nueva categoría, se debe considerar si existe volumen de búsqueda para esa keyword. Al generar páginas dinámicas en el futuro, cada página de producto debe tener su tag `<title>` y `<meta description>` únicos.
