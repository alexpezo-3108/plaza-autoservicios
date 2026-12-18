# Plaza Autoservicios — Sitio web

Sitio estático exportado del diseño. No requiere build ni dependencias.

## Estructura
```
/
├── index.html                  → redirige a Home.dc.html
├── Home.dc.html                → Inicio
├── Conocenos.dc.html           → Conócenos
├── Aliados.dc.html             → Aliados
├── Trabaja.dc.html             → Trabaja con nosotros
├── Vacantes.dc.html            → Vacantes
├── Novedades.dc.html           → Blog
├── NovedadDetalle.dc.html      → Entrada de blog
├── Ubicaciones.dc.html         → Ubícanos
├── VentaCorporativa.dc.html    → Venta corporativa
├── Legal.dc.html               → Legales
├── Guia de estilos.dc.html     → Guía de estilos
├── support.js                  → runtime de las páginas (requerido)
├── vercel.json                 → configuración de Vercel
└── assets/
    ├── *.js / *.css            → navbar, botón delivery (Plazito), confetti, estilos
    ├── *.svg / *.png           → íconos, logos, ilustraciones
    ├── marcas/                 → logos de aliados
    ├── reels/                  → portadas de reels
    └── mapa-norte-chico.json   → geometría del mapa
```

## Vercel
Framework Preset: **Other**, sin Build Command ni Output Directory. La raíz (/) abre Home.dc.html.

## Notas
- React se carga desde unpkg.com (requiere internet).
- La fuente Malmo Sans se espera en `assets/fonts/*.woff2`; si no está, se usa la fuente de respaldo.
