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
  aspect: 'portrait' | 'landscape';
  elevationOffset: number; // Staggered vertical editorial offset in px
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
    id: 'souveraine',
    code: 'OG-01',
    act: 'ACTE I · NÉO-COUTURE',
    title: 'Souveraine d’Ombre',
    subtitle: 'Manteau architectural à épaules sculptées & coulée d’or liquide',
    category: 'Pièce Maîtresse',
    year: '2026',
    image: '/images/look-01.jpg',
    aspect: 'portrait',
    elevationOffset: -22,
    materials: [
      { name: 'Soie mate d’obsidienne', finish: 'Tissage dense 320g', swatch: '#0b0b0d' },
      { name: 'Broderie fil d’or 24K', finish: 'Application asymétrique', swatch: '#d4af37' },
      { name: 'Armature épaule thermoformée', finish: 'Structure futuriste', swatch: '#2b2416' },
    ],
    patternSpec: {
      blocks: 14,
      seamAllowance: '1.5 cm · Couture anglaise',
      drapeAngle: 'Biais 38° sur revers',
      atelierHours: '68 heures',
      silhouetteType: 'coat',
    },
    note: 'Pensé comme une armure silencieuse. La ligne d’épaule prolonge l’architecture brutaliste tandis que l’or coule librement, rompant la symétrie stricte du patronage.',
  },
  {
    id: 'armure-nuit',
    code: 'OG-02',
    act: 'ACTE I · TAILORING FUTURISTE',
    title: 'Armure de Nuit',
    subtitle: 'Tailleur croisé en laine vierge, cape drapée & points de bâti dorés',
    category: 'Tailoring Unisexe',
    year: '2026',
    image: '/images/look-02.jpg',
    aspect: 'portrait',
    elevationOffset: 28,
    materials: [
      { name: 'Drap de laine obsidienne', finish: 'Finition mate brossée', swatch: '#101013' },
      { name: 'Laiton doré brossé', finish: 'Fermoirs géométriques', swatch: '#c9a23b' },
      { name: 'Fil métallique doré', finish: 'Points de construction visibles', swatch: '#f3e09f' },
    ],
    patternSpec: {
      blocks: 19,
      seamAllowance: '1.2 cm · Bord franc gansé',
      drapeAngle: 'Droit-fil strict + cape biais 45°',
      atelierHours: '54 heures',
      silhouetteType: 'suit',
    },
    note: 'Ici le patron ne se cache plus : les lignes de construction deviennent ornement. Le fil d’or trace les lignes de force du corps en mouvement.',
  },
  {
    id: 'drape-solaire',
    code: 'OG-03',
    act: 'ACTE I · SCULPTURE CORPORELLE',
    title: 'Drapé Solaire',
    subtitle: 'Bustier forgé feuille d’or martelée & organza noir plissé soleil',
    category: 'Couture Expérimentale',
    year: '2026',
    image: '/images/look-03.jpg',
    aspect: 'portrait',
    elevationOffset: -18,
    materials: [
      { name: 'Composite doré martelé', finish: 'Dorure à la feuille 24K', swatch: '#e5c158' },
      { name: 'Organza de soie fumé', finish: 'Plissé permanent micro-ondes', swatch: '#0e0e11' },
      { name: 'Tulle technique noir', finish: 'Maintien invisible', swatch: '#1c1c21' },
    ],
    patternSpec: {
      blocks: 11,
      seamAllowance: '0.8 cm · Montage moulé',
      drapeAngle: 'Moulage direct sur buste',
      atelierHours: '82 heures',
      silhouetteType: 'corset',
    },
    note: 'Rencontre entre la rigidité minérale du métal précieux et l’apesanteur de l’organza noir. Une silhouette conçue pour capter le moindre faisceau lumineux.',
  },
  {
    id: 'eclipse',
    code: 'OG-04',
    act: 'ACTE I · MOUVEMENT & LUMIÈRE',
    title: 'Éclipse',
    subtitle: 'Cape-manteau à capuche en satin duchesse & doublure or liquide',
    category: 'Silhouette Défilé',
    year: '2026',
    image: '/images/look-06.jpg',
    aspect: 'portrait',
    elevationOffset: 24,
    materials: [
      { name: 'Satin duchesse noir absolu', finish: 'Tombé lourd & sculptural', swatch: '#070709' },
      { name: 'Soie lamée or liquide', finish: 'Doublure réfléchissante', swatch: '#f0d47d' },
      { name: 'Crin de renfort', finish: 'Volume capuche architecturale', swatch: '#221d14' },
    ],
    patternSpec: {
      blocks: 9,
      seamAllowance: '2.0 cm · Ourlet roulotté main',
      drapeAngle: 'Coupe demi-cercle intégrale',
      atelierHours: '46 heures',
      silhouetteType: 'cloak',
    },
    note: 'Fermée, la pièce est une ombre monolithique. En marche, chaque pas dévoile un éclair d’or pur — une scénographie vestimentaire à elle seule.',
  },
  {
    id: 'fil-velours',
    code: 'OG-05',
    act: 'ARCHIVE MATIÈRE · ATELIER',
    title: 'Alchimie de Surface',
    subtitle: 'Étude textile : velours de soie obsidienne, broderie géométrique & épingles d’or',
    category: 'Recherche Matière',
    year: '2026',
    image: '/images/look-05.jpg',
    aspect: 'landscape',
    elevationOffset: -10,
    materials: [
      { name: 'Velours de soie noir', finish: 'Poil profond absorbant la lumière', swatch: '#060607' },
      { name: 'Cannetille & fil d’or', finish: 'Broderie main haute précision', swatch: '#d4af37' },
      { name: 'Feuille d’or appliquée', finish: 'Finition craquelée kintsugi', swatch: '#b88f27' },
    ],
    patternSpec: {
      blocks: 4,
      seamAllowance: 'Échantillon d’atelier 1:1',
      drapeAngle: 'Sens du poil inversé',
      atelierHours: '31 heures',
      silhouetteType: 'velvet',
    },
    note: 'Avant la silhouette, il y a la matière. Chaque pièce Studio’OG naît d’une expérimentation tactile sur la manière dont le noir absorbe et dont l’or tranche.',
  },
];

export const PATTERN_BLUEPRINTS: PatternBlueprint[] = [
  {
    id: 'patron-souveraine',
    code: 'PAT-01 / V.4',
    title: 'Manteau Souveraine',
    subtitle: 'Patronage architectural asymétrique à épaule prolongée',
    season: 'ACTE I · 2026',
    scale: 'ÉCHELLE 1:5 · CAD VECTORIEL',
    difficulty: 'HAUTE COUTURE · NIVEAU IV',
    totalFabric: '3.80 m (Laize 150 cm)',
    description:
      'Construction en 4 blocs majeurs avec découpe princesse décalée, col montant sculpté sans couture supérieure et manche kimono-raglan à gousset articulé.',
    pieces: [
      {
        id: 'devant',
        code: 'A1',
        name: 'Devant Asymétrique',
        cutCount: '×2 (Soie obsidienne) + ×2 (Toile tailleur)',
        fabric: 'Soie mate 320g',
        grain: 'Droit-fil vertical 0°',
        dimensions: 'L 1240 mm × l 390 mm',
        notes: 'Pince poitrine transférée dans la découpe épaule. Revers libre prévu pour broderie or.',
        path: 'M 95 70 L 235 55 L 265 155 L 245 365 L 85 375 L 70 165 Z',
        seamPath: 'M 83 58 L 245 42 L 278 153 L 257 378 L 72 388 L 57 163 Z',
        grainLine: { x1: 165, y1: 110, x2: 165, y2: 330 },
        labelPos: { x: 165, y: 215 },
      },
      {
        id: 'dos',
        code: 'B1',
        name: 'Dos Architectural',
        cutCount: '×2 (Milieu dos ouvert fente)',
        fabric: 'Soie mate 320g',
        grain: 'Droit-fil 0°',
        dimensions: 'L 1260 mm × l 360 mm',
        notes: 'Carrure élargie de +4.5 cm pour recevoir l’épaulette thermoformée futuriste.',
        path: 'M 335 60 L 495 75 L 510 180 L 485 375 L 330 375 L 320 170 Z',
        seamPath: 'M 322 47 L 507 63 L 523 180 L 498 388 L 317 388 L 307 169 Z',
        grainLine: { x1: 415, y1: 115, x2: 415, y2: 335 },
        labelPos: { x: 415, y: 220 },
      },
      {
        id: 'manche',
        code: 'C2',
        name: 'Manche Sculptée Articulée',
        cutCount: '×2 (Dessus) + ×2 (Dessous)',
        fabric: 'Soie mate + Doublure or',
        grain: 'Biais léger 12°',
        dimensions: 'L 680 mm × l 240 mm',
        notes: 'Courbure coude préformée par 2 pinces géométriques invisibles.',
        path: 'M 575 75 Q 655 35 725 85 L 705 345 L 595 355 Z',
        seamPath: 'M 562 65 Q 655 20 739 76 L 718 358 L 582 368 Z',
        grainLine: { x1: 650, y1: 105, x2: 650, y2: 315 },
        labelPos: { x: 650, y: 215 },
      },
      {
        id: 'col',
        code: 'D1',
        name: 'Col Monolithe Sculpté',
        cutCount: '×2 au pli + ×1 Entoilage rigide',
        fabric: 'Soie obsidienne & fil d’or',
        grain: 'Biais 45°',
        dimensions: 'L 510 mm × H 135 mm',
        notes: 'Structure autoportante encadrant la nuque. Intérieur doublé satin or.',
        path: 'M 140 430 Q 410 390 670 430 L 645 505 Q 410 475 165 505 Z',
        seamPath: 'M 126 420 Q 410 377 685 420 L 656 518 Q 410 487 154 518 Z',
        grainLine: { x1: 310, y1: 455, x2: 510, y2: 455 },
        labelPos: { x: 410, y: 465 },
      },
    ],
  },
  {
    id: 'patron-solaire',
    code: 'PAT-02 / V.2',
    title: 'Corset Solaire',
    subtitle: 'Panneaux facettés géométriques & jupe plissée radiale',
    season: 'ACTE I · 2026',
    scale: 'ÉCHELLE 1:4 · MOULAGE + CAD',
    difficulty: 'SCULPTURE TEXTILE · NIVEAU V',
    totalFabric: '2.40 m Organza + Feuille d’Or',
    description:
      'Patronage en facettes inspiré de l’origami métallique. Chaque panneau suit une ligne de tension radiale pour épouser le buste sans baleinage apparent.',
    pieces: [
      {
        id: 'bustier-centre',
        code: 'S1',
        name: 'Plastron Central Facetté',
        cutCount: '×1 au pli (Base composite dorée)',
        fabric: 'Composite feuille d’or 24K',
        grain: 'Droit-fil 0°',
        dimensions: 'L 340 mm × l 210 mm',
        notes: 'Arête centrale saillante obtenue par thermoformage sur moule bois.',
        path: 'M 125 90 L 210 65 L 295 90 L 270 315 L 210 350 L 150 315 Z',
        seamPath: 'M 113 82 L 210 52 L 307 82 L 281 324 L 210 364 L 139 324 Z',
        grainLine: { x1: 210, y1: 100, x2: 210, y2: 310 },
        labelPos: { x: 210, y: 205 },
      },
      {
        id: 'panneau-flanc',
        code: 'S2',
        name: 'Flanc Latéral Sculpté',
        cutCount: '×2 (Symétrique)',
        fabric: 'Composite doré + Doublure soie',
        grain: 'Droit-fil 0°',
        dimensions: 'L 310 mm × l 175 mm',
        notes: 'Raccord millimétré avec le plastron par agrafage invisible.',
        path: 'M 365 95 L 485 120 L 470 325 L 350 305 Z',
        seamPath: 'M 353 83 L 498 109 L 482 338 L 338 317 Z',
        grainLine: { x1: 420, y1: 135, x2: 412, y2: 290 },
        labelPos: { x: 418, y: 210 },
      },
      {
        id: 'jupe-soleil',
        code: 'S3',
        name: 'Secteur Organza Plissé',
        cutCount: '×4 panneaux circulaires',
        fabric: 'Organza de soie noir fumé',
        grain: 'Biais intégral',
        dimensions: 'Rayon 1120 mm · Arc 90°',
        notes: 'Plissé soleil permanent posé sur ceinture intérieure en gros-grain noir.',
        path: 'M 555 95 Q 645 85 715 135 L 745 450 Q 615 485 515 435 Z',
        seamPath: 'M 544 83 Q 648 72 727 126 L 758 461 Q 615 499 502 446 Z',
        grainLine: { x1: 625, y1: 150, x2: 635, y2: 410 },
        labelPos: { x: 630, y: 285 },
      },
    ],
  },
  {
    id: 'patron-eclipse',
    code: 'PAT-03 / V.1',
    title: 'Cape Éclipse',
    subtitle: 'Volume cinétique en demi-cercle & capuche architecturale',
    season: 'ACTE I · 2026',
    scale: 'ÉCHELLE 1:8 · GÉOMÉTRIE PURE',
    difficulty: 'COUTURE FLUIDE · NIVEAU III',
    totalFabric: '5.20 m Satin Duchesse + 5.20 m Lamé Or',
    description:
      'Une géométrie radicalement épurée : trois pièces monumentales génèrent une amplitude dramatique et révèlent la doublure or liquide à chaque pas.',
    pieces: [
      {
        id: 'cape-corps',
        code: 'E1',
        name: 'Grand Pan Demi-Cercle',
        cutCount: '×2 (Satin noir) + ×2 (Soie or liquide)',
        fabric: 'Satin duchesse / Lamé or',
        grain: 'Biais 45° au centre',
        dimensions: 'Rayon 1480 mm · Envergure 2.9 m',
        notes: 'Fentes passe-bras dissimulées dans les découpes latérales invisibles.',
        path: 'M 95 455 Q 115 110 410 95 Q 455 155 445 455 Z',
        seamPath: 'M 82 468 Q 102 96 420 82 Q 468 150 458 468 Z',
        grainLine: { x1: 215, y1: 375, x2: 365, y2: 195 },
        labelPos: { x: 290, y: 300 },
      },
      {
        id: 'capuche-eclipse',
        code: 'E2',
        name: 'Capuche Monolithe',
        cutCount: '×2 (Extérieur) + ×2 (Doublure or)',
        fabric: 'Satin duchesse + Crin de renfort',
        grain: 'Droit-fil 0°',
        dimensions: 'H 440 mm × P 360 mm',
        notes: 'Bordure avant renforcée au crin pour maintenir une courbe architecturale constante.',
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
    code: 'MED-01',
    title: 'Film Manifeste — Acte I',
    type: 'film',
    typeLabel: 'MÉDIA / FILM',
    format: '4K ANAMORPHIQUE · 2.39:1',
    durationOrSpec: '01:42 · 24 FPS',
    image: '/images/look-06.jpg',
    caption: 'Séquence visuelle en clair-obscur explorant la tension entre ombre absolue et éclat d’or liquide en mouvement.',
    credits: 'Direction Artistique & Stylisme : Studio’OG',
  },
  {
    id: 'm2',
    code: 'MED-02',
    title: 'Campagne — Souveraine',
    type: 'editorial',
    typeLabel: 'ÉDITORIAL',
    format: 'MOYEN FORMAT NUMÉRIQUE',
    durationOrSpec: 'SÉRIE 12 PLANCHES',
    image: '/images/look-01.jpg',
    caption: 'Portrait sculptural en studio noir profond. Mise en valeur de la carrure futuriste et des broderies dorées.',
    credits: 'Stylisme & Patronage : Studio’OG',
  },
  {
    id: 'm3',
    code: 'MED-03',
    title: 'Macro — Fil d’Or & Velours',
    type: 'matiere',
    typeLabel: 'MATIÈRE & ATELIER',
    format: 'MACRO OPTIQUE 100MM',
    durationOrSpec: 'ÉTUDE TEXTILE 1:1',
    image: '/images/look-05.jpg',
    caption: 'Capture intime des gestes d’atelier : épingles dorées, velours absorbant et dorure à la feuille.',
    credits: 'Archive Atelier · Studio’OG',
  },
  {
    id: 'm4',
    code: 'MED-04',
    title: 'Lookbook — Armure de Nuit',
    type: 'editorial',
    typeLabel: 'ÉDITORIAL',
    format: 'TIRAGE ARGENTIQUE NUMÉRISÉ',
    durationOrSpec: 'PLANCHE CONTACT #04',
    image: '/images/look-02.jpg',
    caption: 'Le tailoring masculin-féminin revisité par des lignes de bâti dorées et une cape asymétrique.',
    credits: 'Direction Visuelle : Studio’OG',
  },
  {
    id: 'm5',
    code: 'MED-05',
    title: 'Étude Lumière — Drapé Solaire',
    type: 'film',
    typeLabel: 'MÉDIA / FILM',
    format: 'SLOW MOTION 120 FPS',
    durationOrSpec: '00:58 · BOUCLE SCÉNIQUE',
    image: '/images/look-03.jpg',
    caption: 'Captation haute vitesse des plis d’organza noir autour d’un bustier forgé en or martelé.',
    credits: 'Scénographie & Mode : Studio’OG',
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
      'Conçue pour l’entrée des silhouettes monolithiques. Basse profonde sub-harmonique, pulsation lente de podium et éclats métalliques dorés.',
  },
  {
    id: 'fil-dor',
    code: 'FRÉQ. 02',
    title: 'Fil d’Or',
    subtitle: 'Paysage d’Atelier · Drone Harmonique & Résonance',
    bpm: 'AMBIENT',
    key: 'LA MINEUR',
    mood: 'CONTEMPLATIF · LUMINEUX',
    description:
      'L’atmosphère sonore de l’atelier tard dans la nuit. Harmoniques cristallines, résonances de métal précieux et respiration lente.',
  },
  {
    id: 'eclipse',
    code: 'FRÉQ. 03',
    title: 'Éclipse',
    subtitle: 'Final Futuriste · Arpège Cinétique & Tension',
    bpm: '118 BPM',
    key: 'FA# MINEUR',
    mood: 'FUTURISTE · MAGNÉTIQUE',
    description:
      'Énergie de clôture pour la présentation média. Séquence synthétique tranchante traversant un espace noir infini.',
  },
];
