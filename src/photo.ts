/**
 * Attributs d'image pour une photo du site ("/images/nom", sans extension).
 * Chaque photo existe en deux fichiers : -640 (853 px de haut) et -1125 (pleine taille).
 */
export function photo(base: string, sizes: string) {
  return {
    src: `${base}-1125.webp`,
    srcSet: `${base}-640.webp 640w, ${base}-1125.webp 1125w`,
    sizes,
  };
}
