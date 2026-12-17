import type { ExhibitionImage } from '@orbita/contracts';
import { cameraName, roverName } from '../../../shared/image/describeImage';
import { formatDate } from '../../../shared/image/formatDate';
import { SafeImage } from '../../../shared/image/SafeImage';

interface ExhibitionSceneProps {
  image: ExhibitionImage;
  text: string;
  aiAssisted: boolean;
  /** "Imagen 2 de 5", for screen readers. */
  label: string;
}

/** One image of the tour. The NASA data and the text about it go in separate, named blocks. */
export function ExhibitionScene({ image, text, aiAssisted, label }: ExhibitionSceneProps) {
  const facts = [
    image.takenAt && formatDate(image.takenAt),
    image.mission,
    roverName(image),
    cameraName(image),
  ].filter(Boolean);

  return (
    <section
      aria-label={label}
      className="flex min-h-full snap-start flex-col items-center justify-center gap-4 p-4 md:flex-row md:gap-8 md:p-8"
    >
      <SafeImage
        src={image.mediumUrl}
        alt={image.title}
        loading="lazy"
        className="max-h-[45dvh] w-full min-w-0 object-contain md:max-h-[75dvh] md:flex-[3]"
      />
      <div className="flex w-full flex-col gap-4 md:flex-[2]">
        <div className="flex flex-col gap-1">
          <p className="text-accent text-xs font-medium uppercase">
            {aiAssisted ? 'Texto preparado con ayuda de IA' : 'Texto de la exhibición'}
          </p>
          <p className="text-lg whitespace-pre-line">{text}</p>
        </div>
        <div className="border-line text-muted flex flex-col gap-1 border-t pt-3 text-sm">
          <p className="text-accent text-xs font-medium uppercase">Datos de NASA</p>
          <h2 className="text-ink font-semibold">{image.title}</h2>
          {facts.length > 0 && <p>{facts.join(' · ')}</p>}
          {image.credit && <p>Crédito: {image.credit}</p>}
          <a
            href={image.originalUrl}
            target="_blank"
            rel="noreferrer"
            className="text-accent self-start underline"
          >
            Ver la imagen original
          </a>
        </div>
      </div>
    </section>
  );
}
