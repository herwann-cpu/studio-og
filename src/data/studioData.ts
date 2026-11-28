export interface CreationPiece {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: 'outerwear' | 'silhouettes' | 'deconstruit';
  categoryLabel: string;
  year: string;
  studioImage: string;
  situationImage: string;
  gallery: Array<{ src: string; label: string }>;
  objectPosition?: string;
  materials: Array<{ name: string; finish: string }>;
  patternSpec: {
    blocks: number;
    seamAllowance: string;
    drapeAngle: string;
    atelierHours: string;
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
  scale: string;
  totalFabric: string;
  description: string;
  pieces: PatternBlockPiece[];
}

export const CREATIONS: CreationPiece[] = [
  {
    id: 'ribbed-zip-jacket',
    code: 'OG — 01',
    title: 'Ribbed Zip Jacket',
    subtitle: 'Veste courte zippée à nervures verticales sculptées & pantalon technique noir',
    category: 'outerwear',
    categoryLabel: 'Outerwear',
    year: '2026',
    studioImage: '/images/og-ribbed-jacket-studio.jpg',
    situationImage: '/images/og-ribbed-jacket.jpg',
    gallery: [
      { src: '/images/og-ribbed-jacket-studio.jpg', label: 'Studio' },
      { src: '/images/og-ribbed-jacket.jpg', label: 'En situation' },
    ],
    objectPosition: 'center 28%',
    materials: [
      { name: 'Toile technique noire mate', finish: 'Nervures verticales en relief' },
      { name: 'Zip métallique apparent', finish: 'Fermeture intégrale col montant' },
      { name: 'Pantalon parachute noir', finish: 'Volume froissé technique' },
    ],
    patternSpec: {
      blocks: 16,
      seamAllowance: '1.2 cm · Coutures nervurées',
      drapeAngle: 'Carrure anguleuse structurée',
      atelierHours: '38 h',
    },
    note: 'Architecture stricte d’épaule et nervures verticales tendues. Une silhouette sombre à la géométrie futuriste nette.',
  },
  {
    id: 'patchwork-armor',
    code: 'OG — 02',
    title: 'Patchwork Armor',
    subtitle: 'Veste structurée multi-panneaux cuir, matières techniques & feutre brut',
    category: 'outerwear',
    categoryLabel: 'Outerwear',
    year: '2026',
    studioImage: '/images/og-patchwork-01-studio.jpg',
    situationImage: '/images/og-patchwork-01.jpg',
    gallery: [
      { src: '/images/og-patchwork-01-studio.jpg', label: 'Studio' },
      { src: '/images/og-patchwork-01.jpg', label: 'En situation' },
      { src: '/images/og-patchwork-02-studio.jpg', label: 'Studio · Unisexe' },
      { src: '/images/og-patchwork-02.jpg', label: 'En situation · Unisexe' },
    ],
    objectPosition: 'center 24%',
    materials: [
      { name: 'Panneaux cuir & simili craquelé', finish: 'Découpe anatomique asymétrique' },
      { name: 'Feutre de laine brut', finish: 'Doublure apparente bords francs' },
      { name: 'Surpiqûres contrastées', finish: 'Construction externe visible' },
    ],
    patternSpec: {
      blocks: 22,
      seamAllowance: 'Bords francs & coutures rabattues',
      drapeAngle: 'Découpes multi-axes',
      atelierHours: '42 h',
    },
    note: 'Construction modulaire pensée comme une seconde peau architecturale. Chaque panneau suit les lignes de tension du torse et des bras, assemblé à bords francs.',
  },
  {
    id: 'hooded-drape',
    code: 'OG — 03',
    title: 'Hooded Drape',
    subtitle: 'Capuche drapée enveloppante, superpositions sombres & jersey ajouré',
    category: 'silhouettes',
    categoryLabel: 'Silhouette',
    year: '2026',
    studioImage: '/images/og-hooded-drape-studio.jpg',
    situationImage: '/images/og-hooded-drape.jpg',
    gallery: [
      { src: '/images/og-hooded-drape-studio.jpg', label: 'Studio' },
      { src: '/images/og-hooded-drape.jpg', label: 'En situation' },
    ],
    objectPosition: 'center 24%',
    materials: [
      { name: 'Jersey coton fin semi-transparent', finish: 'Effet peau & tombé souple' },
      { name: 'Capuche châle drapée', finish: 'Empiècements superposés sur épaules' },
      { name: 'Pantalon tailleur noir', finish: 'Base droite minimaliste' },
    ],
    patternSpec: {
      blocks: 12,
      seamAllowance: 'Bords roulottés & coupés francs',
      drapeAngle: 'Moulage libre sur épaules',
      atelierHours: '30 h',
    },
    note: 'Silhouette nomade et dystopique. La capuche descend bas sur le regard et se prolonge en pans drapés sur le buste.',
  },
  {
    id: 'veiled-monolith',
    code: 'OG — 04',
    title: 'Veiled Monolith',
    subtitle: 'Cagoule intégrale drapée, top manches cloche effilochées & jupe longue',
    category: 'silhouettes',
    categoryLabel: 'Silhouette',
    year: '2026',
    studioImage: '/images/og-veiled-01-studio.jpg',
    situationImage: '/images/og-veiled-01.jpg',
    gallery: [
      { src: '/images/og-veiled-01-studio.jpg', label: 'Studio' },
      { src: '/images/og-veiled-01.jpg', label: 'En situation' },
      { src: '/images/og-veiled-02-studio.jpg', label: 'Studio · Envergure' },
      { src: '/images/og-veiled-02.jpg', label: 'En situation · Envergure' },
      { src: '/images/og-veiled-03.jpg', label: 'En situation · Profil' },
    ],
    objectPosition: 'center 22%',
    materials: [
      { name: 'Maille lourde noire déchirée', finish: 'Effilochage main & ourlets bruts' },
      { name: 'Voile coton-viscose', finish: 'Cagoule drapée intégrale' },
      { name: 'Crêpe fluide plissé', finish: 'Jupe longue verticale' },
    ],
    patternSpec: {
      blocks: 11,
      seamAllowance: 'Ourlets bruts effilochés',
      drapeAngle: 'Manches cloche biais 45°',
      atelierHours: '28 h',
    },
    note: 'Effacement du visage au profit de la pure ligne. Les manches extra-longues prolongent le geste tandis que la matière noire absorbe la lumière.',
  },
  {
    id: 'spectral-lace',
    code: 'OG — 05',
    title: 'Spectral Lace',
    subtitle: 'Capuche cagoule & haut déstructuré en dentelle ajourée blanche',
    category: 'silhouettes',
    categoryLabel: 'Silhouette',
    year: '2026',
    studioImage: '/images/og-lace-01-studio.jpg',
    situationImage: '/images/og-lace-01.jpg',
    gallery: [
      { src: '/images/og-lace-01-studio.jpg', label: 'Studio · Dos' },
      { src: '/images/og-lace-01.jpg', label: 'En situation · Dos' },
      { src: '/images/og-lace-front-studio.jpg', label: 'Studio · Face' },
      { src: '/images/og-lace-front.jpg', label: 'En situation · Face' },
      { src: '/images/og-lace-02-studio.jpg', label: 'Studio · Profil' },
      { src: '/images/og-lace-fitting-studio.jpg', label: 'Studio · Détail' },
    ],
    objectPosition: 'center 26%',
    materials: [
      { name: 'Dentelle guipure blanche', finish: 'Découpes irrégulières & franges brutes' },
      { name: 'Capuche sculptée intégrée', finish: 'Construction 3 panneaux' },
      { name: 'Jupe longue noire / Denim délavé', finish: 'Contraste monolithique' },
    ],
    patternSpec: {
      blocks: 9,
      seamAllowance: 'Assemblage bord à bord transparent',
      drapeAngle: 'Moulage libre sur buste',
      atelierHours: '34 h',
    },
    note: 'Détournement radical d’une matière délicate. La dentelle blanche perd tout romantisme pour devenir une carapace spectrale.',
  },
  {
    id: 'perforated-knit',
    code: 'OG — 06',
    title: 'Perforated Knit',
    subtitle: 'Maille monochrome marbrée à perforations organiques & manches longues',
    category: 'deconstruit',
    categoryLabel: 'Déconstruit',
    year: '2026',
    studioImage: '/images/og-perforated-knit-studio.jpg',
    situationImage: '/images/og-perforated-knit.jpg',
    gallery: [
      { src: '/images/og-perforated-knit-studio.jpg', label: 'Studio' },
      { src: '/images/og-perforated-knit.jpg', label: 'En situation' },
    ],
    objectPosition: 'center 24%',
    materials: [
      { name: 'Maille texturée noir & blanc', finish: 'Perforations irrégulières travaillées' },
      { name: 'Coupe ample manches allongées', finish: 'Tombé fluide déstructuré' },
    ],
    patternSpec: {
      blocks: 6,
      seamAllowance: 'Coutures plates invisibles',
      drapeAngle: 'Coupe droite allongée',
      atelierHours: '20 h',
    },
    note: 'Travail de surface organique : la matière ajourée joue avec le contraste brut du noir et du blanc en révélant la peau par fragments.',
  },
  {
    id: 'pleated-layer',
    code: 'OG — 07',
    title: 'Pleated Layer',
    subtitle: 'Manteau kimono drapé & sur-jupe plissée architecturale sur pantalon noir',
    category: 'silhouettes',
    categoryLabel: 'Silhouette',
    year: '2026',
    studioImage: '/images/og-pleated-skirt-studio.jpg',
    situationImage: '/images/og-pleated-skirt.jpg',
    gallery: [
      { src: '/images/og-pleated-skirt-studio.jpg', label: 'Studio' },
      { src: '/images/og-pleated-skirt.jpg', label: 'En situation' },
    ],
    objectPosition: 'center 30%',
    materials: [
      { name: 'Drap noir & tissu pailleté discret', finish: 'Croisé façon kimono ceinturé' },
      { name: 'Popeline grise anthracite', finish: 'Plis creux profonds sur-jupe' },
      { name: 'Pantalon droit noir', finish: 'Superposition intégrale' },
    ],
    patternSpec: {
      blocks: 14,
      seamAllowance: '1.5 cm · Plis marqués à chaud',
      drapeAngle: 'Superposition taille haute',
      atelierHours: '32 h',
    },
    note: 'Dialogue entre le vestiaire traditionnel drapé et le volume contemporain. La sur-jupe plissée structure le bas du corps en mouvement.',
  },
  {
    id: 'draped-mesh',
    code: 'OG — 08',
    title: 'Draped Mesh',
    subtitle: 'Jersey noir semi-transparent, enroulement épaule & traîne asymétrique',
    category: 'deconstruit',
    categoryLabel: 'Déconstruit',
    year: '2026',
    studioImage: '/images/og-mesh-01-studio.jpg',
    situationImage: '/images/og-mesh-01.jpg',
    gallery: [
      { src: '/images/og-mesh-01-studio.jpg', label: 'Studio' },
      { src: '/images/og-mesh-01.jpg', label: 'En situation' },
    ],
    objectPosition: 'center 24%',
    materials: [
      { name: 'Jersey maille fine ajourée', finish: 'Semi-transparence & tombé fluide' },
      { name: 'Écharpe intégrée drapée', finish: 'Enroulement asymétrique' },
      { name: 'Traîne latérale longue', finish: 'Panneau libre coupe franche' },
    ],
    patternSpec: {
      blocks: 7,
      seamAllowance: 'Surjet invisible 0.6 cm',
      drapeAngle: 'Moulage asymétrique 45°',
      atelierHours: '24 h',
    },
    note: 'Tension entre près-du-corps et chutes verticales interminables. Le jersey s’enroule autour de la nuque avant de glisser jusqu’au sol.',
  },
  {
    id: 'asymmetric-shirt',
    code: 'OG — 09',
    title: 'Asymmetric Shirt',
    subtitle: 'Chemise blanche à boutonnage décalé & pantalon tailleur charcoal',
    category: 'deconstruit',
    categoryLabel: 'Déconstruit',
    year: '2026',
    studioImage: '/images/og-shirt-01-studio.jpg',
    situationImage: '/images/og-shirt-01.jpg',
    gallery: [
      { src: '/images/og-shirt-01-studio.jpg', label: 'Studio' },
      { src: '/images/og-shirt-01.jpg', label: 'En situation' },
    ],
    objectPosition: 'center 28%',
    materials: [
      { name: 'Popeline de coton crisp', finish: 'Coupe asymétrique déconstruite' },
      { name: 'Drap tailleur anthracite', finish: 'Pantalon coupe droite fluide' },
      { name: 'Poignets ouverts', finish: 'Volume cassé sur la main' },
    ],
    patternSpec: {
      blocks: 13,
      seamAllowance: '1.2 cm · Coutures anglaises',
      drapeAngle: 'Axe dévié 18°',
      atelierHours: '26 h',
    },
    note: 'La chemise classique déplacée hors de son axe. Le décalage du boutonnage ouvre la clavicule et crée un déséquilibre graphique immédiat.',
  },
  {
    id: 'shadow-profile',
    code: 'OG — 10',
    title: 'Shadow Profile',
    subtitle: 'Maille fluide manches allongées & pantalon large double pince',
    category: 'silhouettes',
    categoryLabel: 'Silhouette',
    year: '2026',
    studioImage: '/images/og-monolith-01-studio.jpg',
    situationImage: '/images/og-monolith-01.jpg',
    gallery: [
      { src: '/images/og-monolith-01-studio.jpg', label: 'Studio' },
      { src: '/images/og-monolith-01.jpg', label: 'En situation' },
      { src: '/images/og-veiled-03-studio.jpg', label: 'Studio · Profil' },
    ],
    objectPosition: 'center 20%',
    materials: [
      { name: 'Maille fluide noire', finish: 'Manches allongées +18 cm' },
      { name: 'Sergé lourd noir', finish: 'Pantalon large double pince' },
    ],
    patternSpec: {
      blocks: 10,
      seamAllowance: '1.5 cm · Finition atelier',
      drapeAngle: 'Droit-fil strict',
      atelierHours: '22 h',
    },
    note: 'Étude sur l’allongement des proportions humaines. Volume vertical étiré, noirs profonds et fluidité absolue.',
  },

  /* ARCHIVE · PROTOTYPES */
  {
    id: 'raw-denim-sleeve',
    code: 'AR — 01',
    title: 'Raw Denim Asymmetry',
    subtitle: 'Prototype mono-manche en denim brut effiloché à coupe diagonale',
    category: 'deconstruit',
    categoryLabel: 'Prototype',
    year: '2025',
    studioImage: '/images/og-denim-asym-studio.jpg',
    situationImage: '/images/og-denim-asym.jpg',
    gallery: [
      { src: '/images/og-denim-asym-studio.jpg', label: 'Studio' },
      { src: '/images/og-denim-asym.jpg', label: 'En situation · Atelier' },
    ],
    objectPosition: 'center 32%',
    materials: [
      { name: 'Denim brut indigo foncé', finish: 'Découpe diagonale & fils tirés' },
      { name: 'Bouton métal récupéré', finish: 'Détail asymétrique épaule' },
    ],
    patternSpec: {
      blocks: 4,
      seamAllowance: 'Bords effilochés bruts',
      drapeAngle: 'Moulage diagonal sur corps',
      atelierHours: '14 h',
    },
    note: 'Expérimentation de déconstruction radicale à partir d’un denim brut, testée directement sur mannequin d’atelier.',
  },
  {
    id: 'textured-drape-pant',
    code: 'AR — 02',
    title: 'Textured Drape Pant',
    subtitle: 'Pantalon ample sculpté en textile jacquard sombre à pans superposés',
    category: 'silhouettes',
    categoryLabel: 'Prototype',
    year: '2025',
    studioImage: '/images/og-textured-pant-studio.jpg',
    situationImage: '/images/og-textured-pant.jpg',
    gallery: [
      { src: '/images/og-textured-pant-studio.jpg', label: 'Studio' },
      { src: '/images/og-textured-pant.jpg', label: 'En situation' },
    ],
    objectPosition: 'center 58%',
    materials: [
      { name: 'Jacquard texturé charbon', finish: 'Motif organique sombre' },
      { name: 'Pans avant superposés', finish: 'Volume sculptural ample' },
    ],
    patternSpec: {
      blocks: 8,
      seamAllowance: '1.5 cm',
      drapeAngle: 'Volume large plié',
      atelierHours: '18 h',
    },
    note: 'Étude de volume bas : superposition de panneaux textiles texturés créant une silhouette fluide et massive.',
  },
  {
    id: 'trench-tie-study',
    code: 'AR — 03',
    title: 'Trench & Tie Study',
    subtitle: 'Étude styling : trench structuré, chemise rayée & cravate libre',
    category: 'outerwear',
    categoryLabel: 'Styling',
    year: '2025',
    studioImage: '/images/og-trench-tie-studio.jpg',
    situationImage: '/images/og-trench-tie.jpg',
    gallery: [
      { src: '/images/og-trench-tie-studio.jpg', label: 'Studio' },
      { src: '/images/og-trench-tie.jpg', label: 'En situation' },
    ],
    objectPosition: 'center 30%',
    materials: [
      { name: 'Gabardine kaki', finish: 'Coupe droite classique détournée' },
      { name: 'Popeline rayée & soie', finish: 'Porté décontracté urbain' },
    ],
    patternSpec: {
      blocks: 12,
      seamAllowance: 'Tailoring classique',
      drapeAngle: 'Droit-fil',
      atelierHours: 'Archive Styling',
    },
    note: 'Recherche sur le détournement des codes tailoring classiques dans un cadre urbain brut.',
  },
  {
    id: 'patchwork-study',
    code: 'AR — 04',
    title: 'Patchwork Study II',
    subtitle: 'Déclinaison unisexe de la veste multi-panneaux cuir & feutre',
    category: 'outerwear',
    categoryLabel: 'Archive',
    year: '2025',
    studioImage: '/images/og-patchwork-02-studio.jpg',
    situationImage: '/images/og-patchwork-02.jpg',
    gallery: [
      { src: '/images/og-patchwork-02-studio.jpg', label: 'Studio' },
      { src: '/images/og-patchwork-02.jpg', label: 'En situation' },
    ],
    objectPosition: 'center 22%',
    materials: [
      { name: 'Cuirs & textiles techniques', finish: 'Assemblage géométrique' },
      { name: 'Feutre gris anthracite', finish: 'Parementures brutes' },
    ],
    patternSpec: {
      blocks: 22,
      seamAllowance: 'Bords francs',
      drapeAngle: 'Coupe droite unisexe',
      atelierHours: '42 h',
    },
    note: 'Pensée sans genre, la veste adapte sa carrure rigide à chaque morphologie tout en conservant sa lecture architecturale.',
  },
  {
    id: 'veiled-study',
    code: 'AR — 05',
    title: 'Veiled Study II',
    subtitle: 'Étude d’envergure — manches cloche & silhouette intégrale',
    category: 'silhouettes',
    categoryLabel: 'Archive',
    year: '2025',
    studioImage: '/images/og-veiled-02-studio.jpg',
    situationImage: '/images/og-veiled-02.jpg',
    gallery: [
      { src: '/images/og-veiled-02-studio.jpg', label: 'Studio' },
      { src: '/images/og-veiled-02.jpg', label: 'En situation' },
      { src: '/images/og-night-01.jpg', label: 'Nocturne' },
    ],
    objectPosition: 'center 22%',
    materials: [
      { name: 'Maille lourde noire', finish: 'Coupe cloche allongée' },
      { name: 'Voile noir', finish: 'Cagoule intégrale' },
    ],
    patternSpec: {
      blocks: 11,
      seamAllowance: 'Bords bruts',
      drapeAngle: 'Biais 45°',
      atelierHours: '28 h',
    },
    note: 'Recherche de silhouette en extension, confrontée entre studio noir et lumière urbaine brute.',
  },
];

export const PATTERN_BLUEPRINTS: PatternBlueprint[] = [
  {
    id: 'patron-patchwork',
    code: 'PAT — 01',
    title: 'Patchwork Armor',
    subtitle: 'Patronage modulaire multi-panneaux cuir & feutre',
    scale: 'ÉCHELLE 1:5 · CAD VECTORIEL',
    totalFabric: '2.80 m Multi-matières',
    description:
      'Découpage anatomique du buste et des manches en empiècements géométriques assemblés à bords francs.',
    pieces: [
      {
        id: 'devant',
        code: 'A1',
        name: 'Devant Panneaux Anatomiques',
        cutCount: '×2 (Cuir & feutre)',
        fabric: 'Cuir grainé + Feutre laine',
        grain: 'Multi-axes 0° / 22°',
        dimensions: '740 × 340 mm',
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
        dimensions: '760 × 360 mm',
        notes: 'Carrure renforcée, parementure intérieure laissée brute sur le col.',
        path: 'M 335 60 L 495 75 L 510 180 L 485 375 L 330 375 L 320 170 Z',
        seamPath: 'M 322 47 L 507 63 L 523 180 L 498 388 L 317 388 L 307 169 Z',
        grainLine: { x1: 415, y1: 115, x2: 415, y2: 335 },
        labelPos: { x: 415, y: 220 },
      },
      {
        id: 'manche',
        code: 'C2',
        name: 'Manche Articulée',
        cutCount: '×2 (Coude renforcé)',
        fabric: 'Cuir taupe + Noir mat',
        grain: 'Biais léger 12°',
        dimensions: '680 × 240 mm',
        notes: 'Empiècement coude contrasté permettant une articulation naturelle.',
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
        dimensions: '490 × 110 mm',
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
    code: 'PAT — 02',
    title: 'Veiled Monolith',
    subtitle: 'Top manches cloche extra-longues & cagoule drapée',
    scale: 'ÉCHELLE 1:4 · RÈGLE JAPONAISE',
    totalFabric: '3.60 m Maille & Crêpe',
    description:
      'Allongement radical des manches (+20 cm) avec ouverture évasée et cagoule intégrée en continuité de l’encolure.',
    pieces: [
      {
        id: 'buste-brut',
        code: 'V1',
        name: 'Corps Boxy Bord Franc',
        cutCount: '×2 (Devant + Dos au pli)',
        fabric: 'Maille lourde noire',
        grain: 'Droit-fil 0°',
        dimensions: '590 × 560 mm',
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
        cutCount: '×2 + Pan 140 cm',
        fabric: 'Voile coton noir',
        grain: 'Biais 45°',
        dimensions: '420 × 1400 mm',
        notes: 'Couvre intégralement le visage tout en restant fluide.',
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
        dimensions: '820 × 440 mm',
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
    code: 'PAT — 03',
    title: 'Asymmetric Shirt',
    subtitle: 'Axe de boutonnage décalé & bas asymétrique',
    scale: 'ÉCHELLE 1:5 · TAILORING',
    totalFabric: '2.10 m Popeline Blanche',
    description:
      'Reprise du patron de chemise classique avec rotation de la patte de boutonnage et allongement asymétrique du devant gauche.',
    pieces: [
      {
        id: 'devant-decale',
        code: 'S1',
        name: 'Devant Asymétrique Décalé',
        cutCount: '×1 Gauche + ×1 Droit',
        fabric: 'Popeline coton 140g',
        grain: 'Droit-fil dévié 18°',
        dimensions: '860 / 640 mm',
        notes: 'Patte de boutonnage courbée créant un pli ouvert naturel au col.',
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
        fabric: 'Popeline entoilée',
        grain: 'Droit-fil 0°',
        dimensions: '430 × 75 mm',
        notes: 'Pointes affinées, porté volontairement ouvert sur la clavicule.',
        path: 'M 520 115 Q 695 85 725 245 Q 720 355 565 375 L 515 295 Z',
        seamPath: 'M 507 103 Q 708 71 739 245 Q 734 368 562 389 L 502 298 Z',
        grainLine: { x1: 605, y1: 150, x2: 605, y2: 335 },
        labelPos: { x: 615, y: 245 },
      },
    ],
  },
];
