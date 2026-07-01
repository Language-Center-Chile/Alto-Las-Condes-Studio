# Alto Las Condes Studio

Landing web desarrollada con **Astro 7**, **Tailwind CSS v4** y soporte para componentes **React/shadcn**. El sitio presenta la propuesta de valor del proyecto, un catálogo de propiedades, una sección de opiniones y navegación multi-idioma mediante query parameter.

## Resumen

La home actual está compuesta por estas secciones:

- `Off`: franja promocional superior.
- `NavBar`: navegación `sticky`, selector de idioma y CTA principal.
- `Hero`: slider principal con mensajes de valor.
- `Properties`: catálogo visual de propiedades.
- `RealStories`: testimonios/opiniones de huéspedes.
- `Footer`: navegación secundaria, contacto y cierre del sitio.

El idioma se controla vía URL:

- `?lang=es`
- `?lang=en`
- `?lang=pt`

## Stack

- [Astro 7](https://astro.build/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide React](https://lucide.dev/)

## Características actuales

- Navegación superior completa y `sticky`.
- Selector de idioma circular para `ES`, `EN` y `PT`.
- Hero con transiciones y contenido traducible.
- Catálogo de propiedades con contenido visual.
- Sección de reseñas/opiniones reales.
- Diseño responsive para mobile y desktop.
- Tokens de marca y estilos centralizados en `src/styles/global.css`.

## Requisitos

- `Node.js >= 22.12.0`
- `npm`

Verificación rápida:

```bash
node -v
npm -v
```

## Instalación

Clona el repositorio e instala dependencias:

```bash
git clone <URL_DEL_REPOSITORIO>
cd Alto-Las-Condes-Studio
npm install
```

Si quieres una instalación exactamente alineada con el lockfile:

```bash
npm ci
```

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run astro -- --help
```

Chequeo de Astro:

```bash
npm run astro -- check
```

## Desarrollo local

Levanta el entorno en desarrollo:

```bash
npm run dev
```

Astro sirve la app por defecto en `http://localhost:4321`.

Ejemplos útiles para revisar idiomas:

- `http://localhost:4321/?lang=es`
- `http://localhost:4321/?lang=en`
- `http://localhost:4321/?lang=pt`

## Estructura del proyecto

```text
Alto-Las-Condes-Studio/
├── .github/
│   └── workflows/
│       └── astro.yml
├── .vscode/
│   ├── extensions.json
│   └── launch.json
├── src/
│   ├── Components/
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   ├── demo.tsx
│   │   │   └── testimonials-columns-1.tsx
│   │   ├── Button.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── NavBar.astro
│   │   ├── Off.astro
│   │   ├── Properties.astro
│   │   ├── RealStories.astro
│   │   └── Testimonials.astro
│   ├── Layouts/
│   │   └── layoutBase.astro
│   ├── lib/
│   │   └── utils.ts
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── .gitignore
├── README.md
├── astro.config.mjs
├── components.json
├── package-lock.json
├── package.json
└── tsconfig.json
```

## Archivos clave

- `src/pages/index.astro`: compone la landing principal.
- `src/Components/NavBar.astro`: navbar principal, idioma y menú mobile.
- `src/Components/Hero.astro`: hero con slider.
- `src/Components/Properties.astro`: sección de propiedades.
- `src/Components/RealStories.astro`: bloque activo de opiniones.
- `src/Layouts/layoutBase.astro`: layout raíz, traducciones client-side y estilos globales del idioma activo.
- `src/styles/global.css`: tokens, tipografías y configuración visual base.

## Convenciones

- Componentes Astro en `PascalCase.astro`.
- Componentes React en `PascalCase.tsx`.
- Alias `@/*` apuntando a `src/*`.
- Traducciones manejadas principalmente con `lang` en URL y diccionarios por componente.

## Despliegue

La configuración actual de Astro define:

- `site: https://tozzty-ui.github.io`
- `base: /Alto-Las-Condes-Studio`

Esto sugiere un despliegue pensado para **GitHub Pages**. Antes de moverlo a otro hosting, revisa `astro.config.mjs` y ajusta `site` y `base` según corresponda.

Build de producción:

```bash
npm run build
```

Preview local:

```bash
npm run preview
```

## Validación y problemas comunes

### Validaciones recomendadas

```bash
npm run astro -- check
npm run build
```

### Problemas habituales

- Si `npm run astro -- check` pide instalar `@astrojs/check`, agrégalo como dependencia de desarrollo.
- Si el build falla por bindings nativos de Astro en Windows, prueba reinstalando dependencias con `npm install`.
- Si el idioma no cambia, revisa que la URL mantenga `?lang=...` y que `layoutBase.astro` siga sincronizando el atributo `lang`.
- Si los estilos no cargan, confirma que `src/styles/global.css` siga importando `tailwindcss`, `tw-animate-css` y `shadcn/tailwind.css`.

## Contribución

Recomendaciones mínimas antes de abrir un PR:

1. Crear una rama descriptiva.
2. Hacer cambios acotados y claros.
3. Validar con `npm run build`.
4. Si aplica, correr `npm run astro -- check`.
5. Documentar cambios visuales con capturas si modificas UI.

Convención sugerida de commits:

```text
feat: agregar nueva sección
fix: corregir responsive del navbar
docs: actualizar README
```

## Notas

- El proyecto hoy tiene componentes de testimonios históricos o alternativos además de `RealStories.astro`.
- La home activa se arma desde `src/pages/index.astro`; si cambias la composición de secciones, actualiza este README para mantenerlo sincronizado.
