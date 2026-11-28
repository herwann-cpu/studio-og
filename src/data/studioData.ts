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
  internalLines?: string[];
  grainLine: { x1: number; y1: number; x2: number; y2: number };
  labelPos: { x: number; y: number };
  dimensions: string;
}

export interface PatternBlueprint {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  referenceImage: string;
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
    id: 'patron-ribbed-jacket',
    code: 'PAT — 01',
    title: 'Ribbed Zip Jacket',
    subtitle: 'Veste courte zippée à nervures verticales & épaule carrée',
    referenceImage: '/images/og-ribbed-jacket-studio.jpg',
    scale: 'ÉCHELLE 1:5 · COUPE ARCHITECTURALE',
    totalFabric: '2.20 m Toile technique noire',
    description:
      'Patronage structuré d’après la veste zippée OG-01 : carrure carrée étendue, emmanchure haute, 2 nervures verticales piquées sur le devant et col officier droit.',
    pieces: [
      {
        id: 'rib-devant',
        code: 'R1',
        name: 'Devant Nervuré (Milieu Zip)',
        cutCount: '×2 (Symétrique · Zip central)',
        fabric: 'Toile technique mate 280g',
        grain: 'Droit-fil 0°',
        dimensions: 'L 540 mm × l 265 mm',
        notes: 'Deux nervures verticales de 12 mm piquées nervure parallèlement au milieu devant pour créer le relief sculptural.',
        path: 'M 70 85 Q 112 96 135 66 L 245 78 C 228 148 232 208 265 245 L 252 382 L 70 382 Z',
        seamPath: 'M 58 74 Q 112 86 138 54 L 258 68 C 242 145 244 205 278 244 L 264 394 L 58 394 Z',
        internalLines: [
          'M 118 92 L 118 382',
          'M 166 74 L 166 382',
          'M 70 245 L 265 245',
        ],
        grainLine: { x1: 205, y1: 115, x2: 205, y2: 340 },
        labelPos: { x: 142, y: 230 },
      },
      {
        id: 'rib-dos',
        code: 'R2',
        name: 'Dos Carrure Étendue',
        cutCount: '×1 au pli + ×2 côtés dos',
        fabric: 'Toile technique mate 280g',
        grain: 'Droit-fil 0°',
        dimensions: 'L 560 mm × l 290 mm',
        notes: 'Épaule prolongée de +3.5 cm avec épaulette structurée et découpe princesse verticale cintrée à la taille.',
        path: 'M 332 76 Q 382 88 418 68 L 530 82 C 512 152 518 205 546 244 L 528 382 L 332 382 Z',
        seamPath: 'M 320 64 Q 382 78 420 56 L 543 72 C 525 148 530 202 559 243 L 540 394 L 320 394 Z',
        internalLines: [
          'M 442 74 Q 436 220 452 382',
          'M 332 162 L 524 162',
        ],
        grainLine: { x1: 386, y1: 118, x2: 386, y2: 342 },
        labelPos: { x: 432, y: 232 },
      },
      {
        id: 'rib-manche',
        code: 'R3',
        name: 'Manche Tailleur Haute',
        cutCount: '×2 (Dessus) + ×2 (Dessous)',
        fabric: 'Toile technique + Doublure satin',
        grain: 'Droit-fil 0°',
        dimensions: 'L 645 mm × l 195 mm',
        notes: 'Tête de manche montée avec léger embu pour épouser l’angle net de l’épaule carrée.',
        path: 'M 615 128 C 632 52 728 52 745 128 L 732 372 L 628 378 Z',
        seamPath: 'M 602 126 C 622 38 738 38 758 126 L 744 384 L 616 390 Z',
        internalLines: [
          'M 680 68 L 680 375',
          'M 622 238 L 738 232',
        ],
        grainLine: { x1: 680, y1: 120, x2: 680, y2: 330 },
        labelPos: { x: 680, y: 215 },
      },
      {
        id: 'rib-col',
        code: 'R4',
        name: 'Col Montant Zip',
        cutCount: '×2 au pli + ×1 Entoilage rigide',
        fabric: 'Toile technique noire',
        grain: 'Biais 45°',
        dimensions: 'L 440 mm × H 72 mm',
        notes: 'Montage droit encadrant le cou jusqu’au haut du zip métallique.',
        path: 'M 185 446 Q 410 422 635 446 L 625 498 Q 410 478 195 498 Z',
        seamPath: 'M 173 436 Q 410 410 647 436 L 635 510 Q 410 489 185 510 Z',
        internalLines: ['M 410 434 L 410 488'],
        grainLine: { x1: 310, y1: 466, x2: 510, y2: 466 },
        labelPos: { x: 410, y: 470 },
      },
    ],
  },
  {
    id: 'patron-patchwork',
    code: 'PAT — 02',
    title: 'Patchwork Armor',
    subtitle: 'Découpes anatomiques multi-matières cuir, simili craquelé & feutre',
    referenceImage: '/images/og-patchwork-01-studio.jpg',
    scale: 'ÉCHELLE 1:5 · MODULAIRE BORDS FRANCS',
    totalFabric: '2.80 m Multi-matières (Cuir / Feutre)',
    description:
      'Patronage fidèle aux empiècements de la veste OG-02 : plastron supérieur en pointe vers le sternum, flanc courbé en simili craquelé, panneau central taupe et manche 3 blocs.',
    pieces: [
      {
        id: 'pw-devant',
        code: 'P1',
        name: 'Devant Multi-Empiècements',
        cutCount: '×2 (4 sous-pièces assemblées)',
        fabric: 'Cuir olive + Simili craquelé + Cuir taupe',
        grain: 'Multi-axes 0° / 18°',
        dimensions: 'L 680 mm × l 310 mm',
        notes: 'Superposition bord franc à 4 mm : plastron haut olive, flanc noir craquelé et panneau vertical taupe.',
        path: 'M 75 72 Q 118 82 142 58 L 258 76 C 242 152 248 212 278 248 L 265 408 L 75 408 Z',
        seamPath: 'M 64 62 Q 118 72 146 47 L 270 67 C 254 148 258 208 290 247 L 276 420 L 64 420 Z',
        internalLines: [
          'M 75 182 L 178 206 L 252 138',
          'M 178 206 Q 158 300 188 408',
          'M 178 206 Q 232 268 268 312',
        ],
        grainLine: { x1: 122, y1: 112, x2: 122, y2: 360 },
        labelPos: { x: 175, y: 245 },
      },
      {
        id: 'pw-parementure',
        code: 'P2',
        name: 'Parementure & Bande Feutre',
        cutCount: '×2 (Feutre apparent)',
        fabric: 'Feutre de laine gris brut',
        grain: 'Droit-fil 0°',
        dimensions: 'L 680 mm × l 95 mm',
        notes: 'Laissée volontairement visible sur la bordure centrale ouverte pour souligner l’épaisseur textile.',
        path: 'M 332 62 L 424 72 L 414 408 L 326 408 Z',
        seamPath: 'M 322 52 L 434 62 L 424 418 L 316 418 Z',
        internalLines: ['M 360 66 L 354 408'],
        grainLine: { x1: 382, y1: 120, x2: 378, y2: 350 },
        labelPos: { x: 374, y: 235 },
      },
      {
        id: 'pw-manche',
        code: 'P3',
        name: 'Manche 3 Blocs (Coude Taupe)',
        cutCount: '×2 (Tête noire + Coude taupe + Poignet gris)',
        fabric: 'Cuir noir + Cuir taupe + Simili gris',
        grain: 'Droit-fil 0°',
        dimensions: 'L 660 mm × l 215 mm',
        notes: 'L’empiècement coude en cuir taupe courbé structure l’articulation du bras visible sur OG-02.',
        path: 'M 518 124 C 542 46 654 46 678 124 L 664 404 L 532 404 Z',
        seamPath: 'M 506 122 C 532 34 664 34 690 122 L 675 416 L 520 416 Z',
        internalLines: [
          'M 526 196 Q 598 176 672 204',
          'M 530 314 Q 598 296 668 320',
        ],
        grainLine: { x1: 598, y1: 105, x2: 598, y2: 370 },
        labelPos: { x: 598, y: 254 },
      },
    ],
  },
  {
    id: 'patron-spectral-lace',
    code: 'PAT — 03',
    title: 'Spectral Lace Hood',
    subtitle: 'Capuche cagoule ogivale, corps dentelle guipure & manches cloche',
    referenceImage: '/images/og-lace-01-studio.jpg',
    scale: 'ÉCHELLE 1:4 · DENTELLE GUIPURE',
    totalFabric: '2.90 m Guipure blanche',
    description:
      'Patronage d’après la silhouette OG-05 : capuche profonde en 2 panneaux profilés, buste court à bas irrégulier effiloché et manches longues évasées.',
    pieces: [
      {
        id: 'lace-capuche',
        code: 'L1',
        name: 'Capuche Cagoule Ogivale',
        cutCount: '×2 (Assemblage couture crête)',
        fabric: 'Dentelle guipure blanche',
        grain: 'Droit-fil 0°',
        dimensions: 'H 410 mm × P 310 mm',
        notes: 'Bord avant festonné conservé brut pour encadrer le visage sans ourlet rapporté.',
        path: 'M 86 112 C 138 42 268 48 286 178 C 296 258 264 328 214 362 L 96 348 C 76 268 74 176 86 112 Z',
        seamPath: 'M 74 108 C 132 30 280 36 298 176 C 308 262 274 338 218 374 L 84 358 C 64 270 62 174 74 108 Z',
        internalLines: [
          'M 124 94 Q 112 220 128 350',
          'M 196 142 L 268 232',
        ],
        grainLine: { x1: 184, y1: 112, x2: 184, y2: 318 },
        labelPos: { x: 184, y: 215 },
      },
      {
        id: 'lace-buste',
        code: 'L2',
        name: 'Buste Boxy Bas Déchiré',
        cutCount: '×2 (Devant + Dos au pli)',
        fabric: 'Dentelle guipure blanche',
        grain: 'Droit-fil 0°',
        dimensions: 'L 520 mm × l 540 mm',
        notes: 'Découpe manuelle irrégulière du bas suivant les motifs floraux de la guipure pour créer les pointes brutes.',
        path: 'M 346 92 Q 422 118 498 92 L 542 114 C 524 178 526 226 552 256 L 546 392 L 502 368 L 464 412 L 424 374 L 386 406 L 348 378 L 334 256 C 358 226 360 178 342 114 Z',
        seamPath: 'M 336 82 Q 422 108 508 82 L 554 108 C 536 176 538 224 564 256 L 558 408 L 336 408 L 322 256 C 346 224 348 176 330 108 Z',
        internalLines: ['M 442 108 L 442 384'],
        grainLine: { x1: 442, y1: 145, x2: 442, y2: 340 },
        labelPos: { x: 442, y: 245 },
      },
      {
        id: 'lace-manche',
        code: 'L3',
        name: 'Manche Cloche Guipure',
        cutCount: '×2 symétriques',
        fabric: 'Dentelle guipure blanche',
        grain: 'Droit-fil 0°',
        dimensions: 'L 740 mm · Ouverture 380 mm',
        notes: 'Évasement marqué à partir du coude, bas festonné non ourlé.',
        path: 'M 632 132 C 652 68 726 68 746 132 L 778 418 Q 690 434 602 418 Z',
        seamPath: 'M 620 130 C 642 56 736 56 758 130 L 792 430 Q 690 446 588 430 Z',
        internalLines: ['M 689 82 L 689 424', 'M 624 270 L 756 270'],
        grainLine: { x1: 689, y1: 132, x2: 689, y2: 386 },
        labelPos: { x: 689, y: 262 },
      },
    ],
  },
];
