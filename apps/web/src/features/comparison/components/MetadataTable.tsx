import type { NasaImage } from '@orbita/contracts';
import { cameraName, roverName } from '../../../shared/image/describeImage';
import { formatDate } from '../../../shared/image/formatDate';

const ROWS: [string, (image: NasaImage) => string | null][] = [
  ['Fecha', (image) => image.takenAt && formatDate(image.takenAt)],
  ['Misión', (image) => image.mission],
  ['Rover', roverName],
  ['Cámara', cameraName],
  ['Sol', (image) => image.sol?.toString() ?? null],
];

export function MetadataTable({ images }: { images: NasaImage[] }) {
  return (
    <div role="region" aria-label="Datos de las imágenes" tabIndex={0} className="overflow-x-auto">
      <table className="w-full min-w-max text-left text-sm">
        <caption className="sr-only">Datos de las imágenes comparadas</caption>
        <thead>
          <tr className="border-line border-b">
            <th scope="col" className="p-2">
              Dato
            </th>
            {images.map((image) => (
              <th key={image.id} scope="col" className="max-w-48 min-w-32 p-2 whitespace-normal">
                {image.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([label, read]) => (
            <tr key={label} className="border-line border-b">
              <th scope="row" className="text-muted p-2 font-normal">
                {label}
              </th>
              {images.map((image) => (
                <td key={image.id} className="p-2">
                  {read(image) ?? 'Sin dato'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
