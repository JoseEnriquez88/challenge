import { type NasaImage, ROVER_CAMERAS } from '@orbita/contracts';

export function roverName({ rover }: Pick<NasaImage, 'rover'>): string | null {
  if (!rover) return null;
  return rover === 'curiosity' ? 'Curiosity' : 'Perseverance';
}

/** The readable name of the camera, or its code when it is not one of the known ones. */
export function cameraName({
  rover,
  camera,
}: Pick<NasaImage, 'rover' | 'camera'>): string | null {
  if (!rover) return camera;
  return ROVER_CAMERAS[rover].find((item) => item.id === camera)?.name ?? camera;
}
