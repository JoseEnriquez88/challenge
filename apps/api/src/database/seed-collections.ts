// Real Image Library records, copied here so the seed never calls NASA.

const ASSETS = 'https://images-assets.nasa.gov/image';

interface SeedImage {
  id: string;
  title: string;
  takenAt: string;
  mission: string;
  credit: string;
  /** Not every record publishes a `medium` file. */
  medium?: 'medium' | 'small' | 'thumb';
}

function toImage({ id, title, takenAt, mission, credit, medium = 'medium' }: SeedImage) {
  const file = (size: string) => `${ASSETS}/${id}/${id}~${size}.jpg`;

  return {
    source: 'LIBRARY' as const,
    sourceId: id,
    title,
    takenAt: new Date(takenAt),
    mission,
    thumbUrl: file('thumb'),
    mediumUrl: file(medium),
    originalUrl: file('orig'),
    credit,
    keywords: [mission],
  };
}

const hubble = { takenAt: '2017-12-08T00:00:00Z', mission: 'Hubble', credit: 'NASA/GSFC' };
const curiosity = { mission: 'Curiosity', credit: 'NASA/JPL-Caltech/MSSS' };

export const DEMO_COLLECTIONS = [
  {
    name: 'Nebulosas del Hubble',
    description: 'Nubes de gas y polvo vistas por el telescopio Hubble.',
    note: 'La nebulosa de la Laguna.',
    // One list per image, in the same order.
    tags: [['Nebulosa', 'Favoritas'], ['Nebulosa'], ['Nebulosa', 'Anillo']],
    images: [
      toImage({
        ...hubble,
        id: 'GSFC_20171208_Archive_e001955',
        title: 'Hubble reveals heart of Lagoon Nebula',
      }),
      toImage({
        ...hubble,
        id: 'GSFC_20171208_Archive_e000699',
        title: 'Hubble View of a Nitrogen-Rich Nebula',
      }),
      toImage({
        ...hubble,
        id: 'GSFC_20171208_Archive_e001464',
        title: 'Hubble reveals the Ring Nebula’s true shape',
        medium: 'small',
      }),
    ],
  },
  {
    name: 'Marte con Curiosity',
    description: 'La llegada del rover y sus primeras vistas del suelo marciano.',
    note: 'Grava junto al lugar de aterrizaje.',
    tags: [['Suelo marciano', 'Favoritas'], ['Aterrizaje'], ['Aterrizaje', 'Favoritas']],
    images: [
      toImage({
        ...curiosity,
        id: 'PIA16018',
        title: 'Gravel-Covered Martian Surface',
        takenAt: '2012-08-08T20:38:18Z',
      }),
      toImage({
        ...curiosity,
        id: 'PIA15991',
        title: 'Curiosity Color Close-Up upon Landing',
        takenAt: '2012-08-07T00:00:04Z',
        medium: 'thumb',
      }),
      toImage({
        ...curiosity,
        id: 'PIA15980',
        title: 'Curiosity Spotted on Parachute by Orbiter',
        takenAt: '2012-08-06T16:27:07Z',
        credit: 'NASA/JPL-Caltech/Univ. of Arizona',
      }),
    ],
  },
];
