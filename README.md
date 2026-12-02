# Srinagaarjun — Nuxt + Three.js Motion Portfolio

This is a new Nuxt 3 / Vue 3 implementation, not a CSS patch to the earlier static portfolio.

## Stack
- Nuxt 3 + Vue 3 + TypeScript
- Three.js WebGL scene (procedural torus-knot sculpture, inner geometry, orbital rings, particle field)
- GSAP + ScrollTrigger for section reveals and scroll-linked motion
- Lenis for smooth inertial scrolling
- Custom pointer-follow cursor with hover labels and magnetic CTA interactions
- Nuxt page transitions and responsive layouts

## Run the Nuxt project

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Nuxt (normally http://localhost:3000).

Production build:

```bash
npm run build
npm run preview
```

Static generation:

```bash
npm run generate
```

## Included routes
- `/` — complete homepage, all sections
- `/projects` — filterable project gallery
- `/about` — full professional profile and experience
- `/work/:slug` — individual case studies for the ten listed projects

## Motion implementation
- The Three.js canvas is mounted once at app level and stays behind the site while scrolling.
- Scroll progress changes the 3D sculpture's position, rotation and scale; pointer movement changes camera parallax.
- Lenis is synchronised with GSAP's ticker and ScrollTrigger.
- All `[data-reveal]` and `[data-stagger]` elements animate into view as they enter the viewport.
- Project cards have 3D hover tilt; buttons support magnetic movement; cursor expands and shows contextual labels.
- Reduced-motion preference disables the WebGL scene, smooth scrolling and cursor effects.

## Static preview
`static-preview/` contains the earlier HTML portfolio with a corrected WebGL stacking layer and an additional CDN-based Three.js + GSAP + Lenis motion engine. Serve that folder with a local HTTP server; opening the HTML directly with `file://` may block ES module imports.

## Important content notes
- The profile illustration and résumé supplied with the previous portfolio are retained in `public/assets/`.
- Some projects use representative visuals where approved project screenshots were not available. Replace those with client-approved work before public launch.
- Project outcome metrics have not been invented.

## Deployment
Nuxt's `netlify` Nitro preset is configured. Connect the repository to Netlify and use `npm run build`; Netlify will use the generated `.output` directory. Confirm the build command and publish directory in Netlify's deploy settings if your site uses a custom configuration.
