import { CREATIONS } from './data/studioData';

export const SITE_URL = 'https://studio-og.fr';

export type PageRoute = 'accueil' | 'collections' | 'atelier' | 'presse' | 'contact';

export interface Route {
  page: PageRoute;
  pieceId?: string;
}

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const DOME = { image: '/images/og-portrait-dome.jpg', imageAlt: 'Silhouette en noir sous une coupole de bois' };

const PAGE_META: Record<PageRoute, RouteMeta> = {
  accueil: {
    path: '/',
    title: 'STUDIO’OG — Mode futuriste, patrons & visuels',
    description: 'Mode futuriste, patronage architectural et matières brutes. Acte I, le 24 décembre 2026.',
    ...DOME,
  },
  collections: {
    path: '/collections',
    title: 'Collections — STUDIO’OG',
    description: 'Les silhouettes d’Acte I et les prototypes d’archive, en studio et en situation.',
    ...DOME,
  },
  atelier: {
    path: '/atelier',
    title: 'L’Atelier — STUDIO’OG',
    description: 'Du tracé au volume : patronage, coupe, montage et essayage à l’atelier parisien de Studio’OG.',
    ...DOME,
  },
  presse: {
    path: '/presse',
    title: 'Presse & projets — STUDIO’OG',
    description: 'Dossier de presse, film de campagne et demandes de prêt.',
    ...DOME,
  },
  contact: {
    path: '/contact',
    title: 'Contact — STUDIO’OG',
    description: 'Écrire à l’atelier : presse, achat professionnel, sur-mesure, collaboration ou rendez-vous.',
    ...DOME,
  },
};

export function pathOf({ page, pieceId }: Route): string {
  return pieceId ? `/collections/${pieceId}` : PAGE_META[page].path;
}

export function parsePath(pathname: string): Route {
  const [page = '', pieceId] = pathname.split('/').filter(Boolean);
  if (page === 'collections' && CREATIONS.some((c) => c.id === pieceId)) return { page, pieceId };
  return Object.hasOwn(PAGE_META, page) && page !== 'accueil' ? { page: page as PageRoute } : { page: 'accueil' };
}

export function metaOf(route: Route): RouteMeta {
  const piece = CREATIONS.find((c) => c.id === route.pieceId);
  if (!piece) return PAGE_META[route.page];
  return {
    path: pathOf(route),
    title: `${piece.title} — STUDIO’OG`,
    description: `${piece.subtitle}.`,
    image: piece.studioImage.replace('/images/', '/images/partage/') + '.jpg',
    imageAlt: `${piece.title}, vue studio`,
  };
}

export const ALL_ROUTES: Route[] = [
  ...(Object.keys(PAGE_META) as PageRoute[]).map((page) => ({ page })),
  ...CREATIONS.map((c) => ({ page: 'collections' as const, pieceId: c.id })),
];
