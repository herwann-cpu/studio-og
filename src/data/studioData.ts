export type StudioSection = 'creations' | 'patrons' | 'media' | 'sons';

export interface CreationPiece {
  id: string;
  code: string;
  act: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  image: string;
  objectPosition?: string;
  aspect: 'portrait' | 'landscape';
  elevationOffset: number;
  materials: Array<{ name: string; finish: string; swatch: string }>;
  patternSpec: {
    blocks: number;
    seamAllowance: string;
    drapeAngle: string;
    atelierHours: string;
    silhouetteType: 'coat' | 'suit' | 'corset' | 'velvet' | 'cloak';
  };
  note: string;
}

export interface PatternBlockPiece {
  id: string;
  code: string;
  name: string;
  cutCount: string;
  fabric: string;
  grain: string;
  notes: string;
  path: string;
  seamPath: string;
  grainLine: { x1: number; y1: number; x2: number; y2: number };
  labelPos: { x: number; y: number };
  dimensions: string;
}

export interface PatternBlueprint {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  season: string;
  scale: string;
  difficulty: string;
  totalFabric: string;
  description: string;
  pieces: PatternBlockPiece[];
}

export interface MediaItem {
  id: string;
  code: string;
  title: string;
  type: 'editorial' | 'film' | 'matiere';
  typeLabel: string;
  format: string;
  durationOrSpec: string;
  image: string;
  objectPosition?: string;
  caption: string;
  credits: string;
}

export interface SonicTrack {
  id: 'obsidienne' | 'fil-dor' | 'eclipse';
  code: string;
  title: string;
  subtitle: string;
  bpm: string;
  key: string;
  mood: string;
  description: string;
}

export const CREATIONS: CreationPiece[] = [
  {
    id: 'patchwork-armor',
    code: 'OG-01',
    act: 'PROTOTYPE 01 · ASSEMBLAGE BRUT',
    title: 'Patchwork Armor',
    subtitle: 'Veste structurée multi-panneaux cuir, matières techniques & feutre à bords francs',
    category: 'Outerwear Futuriste',
    year: '2026',
    image: '/images/og-patchwork-01.jpg',
    objectPosition: 'center 35%',
    aspect: 'portrait',
    elevationOffset: -20,
    materials: [
      { name: 'Panneaux cuir & simili craquelé', finish: 'Découpe géométrique asymétrique', swatch: '#2a2b29' },
      { name: 'Feutre de laine brut', finish: 'Doublure apparente bords francs', swatch: '#4a4a4c' },
      { name: 'Surpiqûres contrastées', finish: 'Construction externe visible', swatch: '#b09549' },
    ],
    patternSpec: {
      blocks: 22,
      seamAllowance: 'Bords francs & coutures rabattues',
      drapeAngle: 'Découpes anatomiques multi-axes',
      atelierHours: '42 heures',
      silhouetteType: 'coat',
    },
    note: 'Construction modulaire inspirée d’une armure organique. Chaque panneau suit les lignes de tension du torse et du bras, assemblé avec des textures brutes et des coutures laissées visibles.',
  },
  {
    id: 'veiled-monolith',
    code: 'OG-02',
    act: 'PROTOTYPE 02 · SILHOUETTE SOMBRE',
    title: 'Veiled Monolith',
    subtitle: 'Cagoule intégrale drapé noir, top manches évasées effilochées & jupe longue plissée',
    category: 'Total Look Noir',
    year: '2026',
    image: '/images/og-veiled-01.jpg',
    objectPosition: 'center 25%',
    aspect: 'portrait',
    elevationOffset: 24,
    materials: [
      { name: 'Maille lourde noire déchirée', finish: 'Effilochage main & ourlets bruts', swatch: '#0c0c0e' },
      { name: 'Voile coton-viscose', finish: 'Cagoule drapée intégrale', swatch: '#17171a' },
      { name: 'Crêpe fluide plissé', finish: 'Jupe longue volume vertical', swatch: '#080809' },
    ],
    patternSpec: {
      blocks: 11,
      seamAllowance: 'Ourlets bruts effilochés',
      drapeAngle: 'Manches cloche coupées en biais',
      atelierHours: '28 heures',
      silhouetteType: 'cloak',
    },
    note: 'Effacement du visage au profit de la pure silhouette. Les manches extra-longues prolongent le geste tandis que le drapé noir absorbe la lumière.',
  },
  {
    id: 'spectral-lace',
    code: 'OG-03',
    act: 'PROTOTYPE 03 · CONTRASTE SPECTRAL',
    title: 'Spectral Lace',
    subtitle: 'Top à capuche cagoule en dentelle ajourée déstructurée sur jupe longue noire',
    category: 'Expérimental',
    year: '2026',
    image: '/images/og-lace-01.jpg',
    objectPosition: 'center 30%',
    aspect: 'portrait',
    elevationOffset: -16,
    materials: [
      { name: 'Dentelle guipure blanche', finish: 'Découpes irrégulières & franges brutes', swatch: '#dcd9d0' },
      { name: 'Capuche sculptée intégrée', finish: 'Construction 3 panneaux', swatch: '#b8b4aa' },
      { name: 'Jupe longue noire', finish: 'Contraste monolithique', swatch: '#09090b' },
    ],
    patternSpec: {
      blocks: 9,
      seamAllowance: 'Assemblage bord à bord transparent',
      drapeAngle: 'Découpe libre sur mannequin',
      atelierHours: '34 heures',
      silhouetteType: 'corset',
    },
    note: 'Détournement d’une matière délicate en pièce radicale et spectrale. La dentelle perd tout romantisme pour devenir une seconde peau brute et protectrice.',
  },
  {
    id: 'draped-mesh',
    code: 'OG-04',
    act: 'PROTOTYPE 04 · ASYMÉTRIE & TRAÎNE',
    title: 'Draped Mesh',
    subtitle: 'Top jersey noir semi-transparent, col drapé sculptural & traîne asymétrique',
    category: 'Silhouette Fluide',
    year: '2026',
    image: '/images/og-mesh-01.jpg',
    objectPosition: 'center 25%',
    aspect: 'portrait',
    elevationOffset: 22,
    materials: [
      { name: 'Jersey maille fine ajourée', finish: 'Semi-transparence & tombé fluide', swatch: '#141418' },
      { name: 'Écharpe intégrée drapée', finish: 'Enroulement asymétrique épaule', swatch: '#0b0b0e' },
      { name: 'Traîne latérale longue', finish: 'Panneau libre coupe franche', swatch: '#1d1d22' },
    ],
    patternSpec: {
      blocks: 7,
      seamAllowance: 'Surjet fin invisible 0.6 cm',
      drapeAngle: 'Moulage asymétrique biais 45°',
      atelierHours: '24 heures',
      silhouetteType: 'velvet',
    },
    note: 'Jeu de tension entre près-du-corps et chutes verticales interminables. Le jersey s’enroule autour du cou avant de glisser jusqu’au sol.',
  },
  {
    id: 'deconstructed-shirt',
    code: 'OG-05',
    act: 'PROTOTYPE 05 · TAILORING DÉCONSTRUIT',
    title: 'Asymmetric Shirt',
    subtitle: 'Chemise blanche à boutonnage décalé, pan asymétrique & pantalon tailleur charcoal',
    category: 'Tailoring Brut',
    year: '2026',
    image: '/images/og-shirt-01.jpg',
    objectPosition: 'center 32%',
    aspect: 'portrait',
    elevationOffset: -18,
    materials: [
      { name: 'Popeline de coton crisp', finish: 'Coupe asymétrique déconstruite', swatch: '#e6e4de' },
      { name: 'Drap tailleur gris anthracite', finish: 'Pantalon coupe droite fluide', swatch: '#2e3033' },
      { name: 'Finition poignets ouverts', finish: 'Volume cassé sur la main', swatch: '#b09549' },
    ],
    patternSpec: {
      blocks: 13,
      seamAllowance: '1.2 cm · Coutures anglaises',
      drapeAngle: 'Axe de boutonnage dévié 18°',
      atelierHours: '26 heures',
      silhouetteType: 'suit',
    },
    note: 'La chemise classique déplacée hors de son axe. Le décalage du boutonnage ouvre le col et crée un déséquilibre graphique immédiat.',
  },
  {
    id: 'shadow-profile',
    code: 'OG-06',
    act: 'PROTOTYPE 06 · VOLUME VERTICAL',
    title: 'Shadow Profile',
    subtitle: 'Maille noire manches extra-longues & pantalon large à pinces profondes',
    category: 'Silhouette Archive',
    year: '2026',
    image: '/images/og-monolith-01.jpg',
    objectPosition: 'center 25%',
    aspect: 'portrait',
    elevationOffset: 20,
    materials: [
      { name: 'Maille fluide noire', finish: 'Manches allongées +18 cm', swatch: '#0d0d10' },
      { name: 'Sergé lourd noir', finish: 'Pantalon large double pince', swatch: '#16161a' },
    ],
    patternSpec: {
      blocks: 10,
      seamAllowance: '1.5 cm · Finition atelier',
      drapeAngle: 'Droit-fil strict allongé',
      atelierHours: '22 heures',
      silhouetteType: 'suit',
    },
    note: 'Recherche sur l’allongement de la silhouette humaine. Proportions étirées, noirs profonds et liberté de mouvement totale.',
  },
];

export const PATTERN_BLUEPRINTS: PatternBlueprint[] = [
  {
    id: 'patron-patchwork',
    code: 'PAT-01 / V.4',
    title: 'Veste Patchwork Armor',
    subtitle: 'Patronage modulaire multi-panneaux cuir & feutre',
    season: 'PROTOTYPE 01 · 2026',
    scale: 'ÉCHELLE 1:5 · CAD VECTORIEL',
    difficulty: 'ASSEMBLAGE MODULAIRE · NIVEAU IV',
    totalFabric: '2.80 m Multi-matières (Cuir / Feutre)',
    description:
      'Découpage anatomique du buste et des manches en empiècements géométriques assemblés à bords francs pour créer une structure rigide et futuriste.',
    pieces: [
      {
        id: 'devant',
        code: 'A1',
        name: 'Devant Panneaux Anatomiques',
        cutCount: '×2 (Empiècements cuir/feutre)',
        fabric: 'Cuir grainé + Feutre laine',
        grain: 'Multi-axes 0° / 22°',
        dimensions: 'L 740 mm × l 340 mm',
        notes: 'Découpe en 6 sous-blocs géométriques surpiqués bord franc à 3 mm.',
        path: 'M 95 70 L 235 55 L 265 155 L 245 365 L 85 375 L 70 165 Z',
        seamPath: 'M 83 58 L 245 42 L 278 153 L 257 378 L 72 388 L 57 163 Z',
        grainLine: { x1: 165, y1: 110, x2: 165, y2: 330 },
        labelPos: { x: 165, y: 215 },
      },
      {
        id: 'dos',
        code: 'B1',
        name: 'Dos Structuré',
        cutCount: '×2 (Milieu dos apparent)',
        fabric: 'Simili mat & laine',
        grain: 'Droit-fil 0°',
        dimensions: 'L 760 mm × l 360 mm',
        notes: 'Carrure renforcée, parementure intérieure laissée brute sur le col.',
        path: 'M 335 60 L 495 75 L 510 180 L 485 375 L 330 375 L 320 170 Z',
        seamPath: 'M 322 47 L 507 63 L 523 180 L 498 388 L 317 388 L 307 169 Z',
        grainLine: { x1: 415, y1: 115, x2: 415, y2: 335 },
        labelPos: { x: 415, y: 220 },
      },
      {
        id: 'manche',
        code: 'C2',
        name: 'Manche Articulée 3 Empiècements',
        cutCount: '×2 (Coude renforcé)',
        fabric: 'Cuir taupe + Noir mat',
        grain: 'Biais léger 12°',
        dimensions: 'L 680 mm × l 240 mm',
        notes: 'Empiècement coude contrasté permettant une articulation naturelle du bras.',
        path: 'M 575 75 Q 655 35 725 85 L 705 345 L 595 355 Z',
        seamPath: 'M 562 65 Q 655 20 739 76 L 718 358 L 582 368 Z',
        grainLine: { x1: 650, y1: 105, x2: 650, y2: 315 },
        labelPos: { x: 650, y: 215 },
      },
      {
        id: 'col',
        code: 'D1',
        name: 'Col Montant Brut',
        cutCount: '×2 au pli',
        fabric: 'Cuir mat + Feutre',
        grain: 'Biais 45°',
        dimensions: 'L 490 mm × H 110 mm',
        notes: 'Fermeture ouverte asymétrique encadrant la nuque.',
        path: 'M 140 430 Q 410 390 670 430 L 645 505 Q 410 475 165 505 Z',
        seamPath: 'M 126 420 Q 410 377 685 420 L 656 518 Q 410 487 154 518 Z',
        grainLine: { x1: 310, y1: 455, x2: 510, y2: 455 },
        labelPos: { x: 410, y: 465 },
      },
    ],
  },
  {
    id: 'patron-veiled',
    code: 'PAT-02 / V.2',
    title: 'Silhouette Veiled Monolith',
    subtitle: 'Top manches cloche extra-longues & cagoule drapée',
    season: 'PROTOTYPE 02 · 2026',
    scale: 'ÉCHELLE 1:4 · RÈGLE JAPONAISE',
    difficulty: 'VOLUME & DRAPÉ · NIVEAU III',
    totalFabric: '3.60 m Maille & Crêpe Noir',
    description:
      'Patronage basé sur l’allongement radical des manches (+20 cm) avec ouverture évasée et cagoule intégrée en continuité de l’encolure.',
    pieces: [
      {
        id: 'buste-brut',
        code: 'V1',
        name: 'Corps Boxy Bord Franc',
        cutCount: '×2 (Devant + Dos au pli)',
        fabric: 'Maille lourde noire',
        grain: 'Droit-fil 0°',
        dimensions: 'L 590 mm × l 560 mm',
        notes: 'Ourlet inférieur laissé brut et effiloché à la main après montage.',
        path: 'M 125 90 L 210 65 L 295 90 L 270 315 L 210 350 L 150 315 Z',
        seamPath: 'M 113 82 L 210 52 L 307 82 L 281 324 L 210 364 L 139 324 Z',
        grainLine: { x1: 210, y1: 100, x2: 210, y2: 310 },
        labelPos: { x: 210, y: 205 },
      },
      {
        id: 'cagoule-voile',
        code: 'V2',
        name: 'Cagoule & Pan Drapé',
        cutCount: '×2 + Pan libre 140 cm',
        fabric: 'Voile coton noir',
        grain: 'Biais 45°',
        dimensions: 'H 420 mm × L pan 1400 mm',
        notes: 'Couvre intégralement le visage tout en restant respirant et fluide.',
        path: 'M 365 95 L 485 120 L 470 325 L 350 305 Z',
        seamPath: 'M 353 83 L 498 109 L 482 338 L 338 317 Z',
        grainLine: { x1: 420, y1: 135, x2: 412, y2: 290 },
        labelPos: { x: 418, y: 210 },
      },
      {
        id: 'manche-cloche',
        code: 'V3',
        name: 'Manche Cloche Extra-Longue',
        cutCount: '×2 symétriques',
        fabric: 'Maille lourde noire',
        grain: 'Droit-fil 0°',
        dimensions: 'L 820 mm · Ouverture 440 mm',
        notes: 'Évasement progressif dès le coude pour recouvrir la main.',
        path: 'M 555 95 Q 645 85 715 135 L 745 450 Q 615 485 515 435 Z',
        seamPath: 'M 544 83 Q 648 72 727 126 L 758 461 Q 615 499 502 446 Z',
        grainLine: { x1: 625, y1: 150, x2: 635, y2: 410 },
        labelPos: { x: 630, y: 285 },
      },
    ],
  },
  {
    id: 'patron-shirt',
    code: 'PAT-03 / V.1',
    title: 'Chemise Déconstruite',
    subtitle: 'Axe de boutonnage décalé & bas asymétrique',
    season: 'PROTOTYPE 05 · 2026',
    scale: 'ÉCHELLE 1:5 · TAILORING',
    difficulty: 'DÉCONSTRUCTION · NIVEAU III',
    totalFabric: '2.10 m Popeline Blanche',
    description:
      'Reprise du patron de chemise classique avec rotation de la patte de boutonnage et allongement asymétrique du devant gauche.',
    pieces: [
      {
        id: 'devant-decale',
        code: 'S1',
        name: 'Devant Asymétrique Décalé',
        cutCount: '×1 Gauche + ×1 Droit différent',
        fabric: 'Popeline coton 140g',
        grain: 'Droit-fil dévié 18°',
        dimensions: 'L 860 mm / 640 mm',
        notes: 'Patte de boutonnage courbée créant un pli ouvert naturel au niveau du col.',
        path: 'M 95 455 Q 115 110 410 95 Q 455 155 445 455 Z',
        seamPath: 'M 82 468 Q 102 96 420 82 Q 468 150 458 468 Z',
        grainLine: { x1: 215, y1: 375, x2: 365, y2: 195 },
        labelPos: { x: 290, y: 300 },
      },
      {
        id: 'col-ouvert',
        code: 'S2',
        name: 'Col & Pied de Col Libre',
        cutCount: '×2',
        fabric: 'Popeline entoilée légère',
        grain: 'Droit-fil 0°',
        dimensions: 'L 430 mm × H 75 mm',
        notes: 'Pointes affinées, porté volontairement ouvert sur la clavicule.',
        path: 'M 520 115 Q 695 85 725 245 Q 720 355 565 375 L 515 295 Z',
        seamPath: 'M 507 103 Q 708 71 739 245 Q 734 368 562 389 L 502 298 Z',
        grainLine: { x1: 605, y1: 150, x2: 605, y2: 335 },
        labelPos: { x: 615, y: 245 },
      },
    ],
  },
];

export const MEDIA_ARCHIVE: MediaItem[] = [
  {
    id: 'm1',
    code: 'ARC-01',
    title: 'Portrait — Coupole',
    type: 'editorial',
    typeLabel: 'ÉDITORIAL',
    format: 'PORTRAIT ARCHITECTURAL',
    durationOrSpec: 'SÉRIE STUDIO’OG',
    image: '/images/og-portrait-dome.jpg',
    objectPosition: 'center 35%',
    caption: 'Silhouette sombre inscrite dans une géométrie radiale en bois brut. Point de départ visuel de l’univers Studio’OG.',
    credits: 'Direction & Archive : Studio’OG',
  },
  {
    id: 'm2',
    code: 'ARC-02',
    title: 'Atelier — Tracé du Patron',
    type: 'matiere',
    typeLabel: 'ATELIER / PATRON',
    format: 'DOCUMENTAIRE ATELIER',
    durationOrSpec: 'RÈGLE JAPONAISE & PISTOLET',
    image: '/images/og-atelier-patron.jpg',
    objectPosition: 'center 45%',
    caption: 'Mise à plat des courbes et lignes de coupe sur papier patron avant découpe du prototype.',
    credits: 'Patronage : Studio’OG',
  },
  {
    id: 'm3',
    code: 'ARC-03',
    title: 'Atelier — Montage Machine',
    type: 'matiere',
    typeLabel: 'ATELIER / PROTOTYPE',
    format: 'WORK IN PROGRESS',
    durationOrSpec: 'ASSEMBLAGE TOILE & MESH',
    image: '/images/og-atelier-machine.jpg',
    objectPosition: 'center 45%',
    caption: 'Assemblage direct des panneaux de toile épaisse et résille technique à l’atelier.',
    credits: 'Confection : Studio’OG',
  },
  {
    id: 'm4',
    code: 'ARC-04',
    title: 'Nocturne — Mouvement',
    type: 'film',
    typeLabel: 'MÉDIA / CAPTATION',
    format: 'FLOU CINÉTIQUE NUIT',
    durationOrSpec: 'FRAME 24 FPS',
    image: '/images/og-night-01.jpg',
    objectPosition: 'center 40%',
    caption: 'Captation nocturne en vitesse lente traduisant l’énergie brute et urbaine des silhouettes.',
    credits: 'Image : Studio’OG',
  },
  {
    id: 'm5',
    code: 'ARC-05',
    title: 'Patchwork Armor — Vue Femme',
    type: 'editorial',
    typeLabel: 'ÉDITORIAL',
    format: 'LOOKBOOK UNISEXE',
    durationOrSpec: 'PROTOTYPE 01 · VARIATION',
    image: '/images/og-patchwork-02.jpg',
    objectPosition: 'center 25%',
    caption: 'La veste patchwork multi-matières portée en coupe unisexe, révélant les bords francs de feutre.',
    credits: 'Stylisme : Studio’OG',
  },
  {
    id: 'm6',
    code: 'ARC-06',
    title: 'Veiled Monolith — Envergure',
    type: 'editorial',
    typeLabel: 'ÉDITORIAL',
    format: 'ÉTUDE VOLUME',
    durationOrSpec: 'PROTOTYPE 02 · FACE',
    image: '/images/og-veiled-02.jpg',
    objectPosition: 'center 22%',
    caption: 'Déploiement des manches cloche extra-longues et du drapé cagoule noir absolu.',
    credits: 'Stylisme : Studio’OG',
  },
  {
    id: 'm7',
    code: 'ARC-07',
    title: 'Veiled Monolith — Profil Urbain',
    type: 'film',
    typeLabel: 'MÉDIA / CAPTATION',
    format: 'EXTÉRIEUR BRUTALISTE',
    durationOrSpec: 'PROTOTYPE 02 · PROFIL',
    image: '/images/og-veiled-03.jpg',
    objectPosition: 'center 28%',
    caption: 'Profil monolithique noir face aux façades géométriques en béton.',
    credits: 'Direction Visuelle : Studio’OG',
  },
  {
    id: 'm8',
    code: 'ARC-08',
    title: 'Spectral Lace — Capuche Profil',
    type: 'editorial',
    typeLabel: 'ÉDITORIAL',
    format: 'DÉTAIL MATIÈRE',
    durationOrSpec: 'PROTOTYPE 03 · PROFIL',
    image: '/images/og-lace-02.jpg',
    objectPosition: 'center 25%',
    caption: 'Volume de la capuche cagoule en dentelle ajourée blanche sur jupe longue noire.',
    credits: 'Stylisme : Studio’OG',
  },
];

export const SONIC_TRACKS: SonicTrack[] = [
  {
    id: 'obsidienne',
    code: 'FRÉQ. 01',
    title: 'Obsidienne',
    subtitle: 'Bande-son Défilé · Pulse Industriel & Nappes Dorées',
    bpm: '92 BPM',
    key: 'RÉ MINEUR',
    mood: 'ARCHITECTURAL · HYPNOTIQUE',
    description:
      'Basse profonde sub-harmonique, pulsation lente de podium et éclats métalliques froids pour accompagner les silhouettes sombres.',
  },
  {
    id: 'fil-dor',
    code: 'FRÉQ. 02',
    title: 'Fil d’Or',
    subtitle: 'Paysage d’Atelier · Drone Harmonique & Résonance',
    bpm: 'AMBIENT',
    key: 'LA MINEUR',
    mood: 'NOCTURNE · MINIMAL',
    description:
      'Atmosphère sonore de l’atelier tard dans la nuit : nappes lentes, harmoniques métalliques et tension sourde.',
  },
  {
    id: 'eclipse',
    code: 'FRÉQ. 03',
    title: 'Éclipse',
    subtitle: 'Final Futuriste · Arpège Cinétique & Tension',
    bpm: '118 BPM',
    key: 'FA# MINEUR',
    mood: 'UNDERGROUND · MAGNÉTIQUE',
    description:
      'Séquence synthétique tranchante et rythme tendu pour la clôture vidéo et les défilés underground.',
  },
];
