import type { ImageFiltersResponse, SearchMode } from '@orbita/contracts';
import type { FilterName, FilterValues } from '../lib/searchParams';

const LABELS: Record<FilterName, string> = {
  q: 'Texto',
  mission: 'Misión',
  yearFrom: 'Desde',
  yearTo: 'Hasta',
  rover: 'Rover',
  camera: 'Cámara',
  dateFrom: 'Desde',
  dateTo: 'Hasta',
  sol: 'Sol',
};

interface ActiveFiltersProps {
  mode: SearchMode;
  values: FilterValues;
  options: ImageFiltersResponse | undefined;
  onRemove: (name: FilterName) => void;
}

export function ActiveFilters({ mode, values, options, onRemove }: ActiveFiltersProps) {
  const text = (name: FilterName, value: string) => {
    if (name === 'mission') {
      return options?.missions.find((mission) => mission.id === value)?.name ?? value;
    }
    if (name === 'camera') {
      const cameras = options?.rovers.find((rover) => rover.id === values.rover)?.cameras;
      return cameras?.find((camera) => camera.id === value)?.name ?? value;
    }
    return value;
  };

  // The rover cannot be removed: it can only be changed.
  const entries = (Object.entries(values) as [FilterName, string][]).filter(
    ([name]) => !(mode === 'mars' && name === 'rover'),
  );
  if (entries.length === 0) return null;

  return (
    <ul aria-label="Filtros activos" className="flex flex-wrap gap-2">
      {entries.map(([name, value]) => (
        <li key={name}>
          <button
            type="button"
            onClick={() => onRemove(name)}
            className="border-line bg-surface hover:border-accent min-h-9 rounded-full border px-3 text-sm"
          >
            <span className="sr-only">Quitar filtro </span>
            {LABELS[name]}: {text(name, value)} <span aria-hidden="true">✕</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
