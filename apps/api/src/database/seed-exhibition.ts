import { DEMO_EXHIBITION_SLUG } from '@orbita/contracts';

/** Exhibition of the demo account, with texts written by hand. */
export const DEMO_EXHIBITION = {
  collectionName: 'Marte con Curiosity',
  /** Fixed, so the link to the demo does not change between installations. */
  slug: DEMO_EXHIBITION_SLUG,
  title: 'Curiosity llega a Marte',
  introduction:
    'En agosto de 2012 el rover Curiosity aterrizó en Marte. Estas imágenes recorren su ' +
    'llegada: el descenso visto desde la órbita y las primeras miradas al suelo.',
  /** By the NASA id of each image. */
  texts: {
    PIA15980:
      'Curiosity todavía cuelga de su paracaídas. Una nave en órbita lo fotografió en pleno ' +
      'descenso.',
    PIA15991: 'Una de las primeras vistas en color después del aterrizaje.',
    PIA16018:
      'Ya sobre la superficie, el suelo aparece cubierto de grava: el terreno que el rover ' +
      'empezaba a estudiar.',
  } as Partial<Record<string, string>>,
};
