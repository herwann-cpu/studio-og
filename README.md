# STUDIO'OG — Stylisme Futuriste, Patrons, Visuels & Sons

Site web expérimental noir & or pour **Studio'OG**, laboratoire de stylisme futuriste réunissant :

- **01 · Créations (Défilé Spatial)** : Galerie horizontale interactive (molette, glisser-déposer, clavier) avec **Calque Patron** (superposition vectorielle de patronage sur les silhouettes) et Dossiers Couture détaillés.
- **02 · Patrons (Laboratoire de Patronage)** : Table de patronage CAD vectorielle interactive en or sur obsidienne (marges de couture, droit-fil, cotes et inspection des blocs).
- **03 · Visuels & Média** : Planche contact filtrable et reel anamorphique 2.39:1.
- **04 · Sons & Manifeste** : Synthétiseur Web Audio API générant en temps réel 3 paysages sonores de défilé avec spectre doré live (Canvas 60fps).

## Développement local

```bash
npm install
npm run dev
```

## Build & Déploiement Cloudflare Workers (Static Assets)

```bash
npm run build
```

Hébergé sur **Cloudflare Workers Static Assets** (`wrangler.jsonc`).
