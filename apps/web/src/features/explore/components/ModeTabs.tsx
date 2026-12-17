import { Button } from '../../../shared/ui/Button';
import type { ExploreMode } from '../lib/exploreMode';

const MODES: { id: ExploreMode; label: string }[] = [
  { id: 'library', label: 'Archivo NASA' },
  { id: 'mars', label: 'Rovers en Marte' },
  { id: 'describe', label: 'Describir' },
];

interface ModeTabsProps {
  mode: ExploreMode;
  onChange: (mode: ExploreMode) => void;
}

export function ModeTabs({ mode, onChange }: ModeTabsProps) {
  return (
    <div role="group" aria-label="Dónde buscar" className="flex flex-wrap gap-2">
      {MODES.map((item) => (
        <Button
          key={item.id}
          variant={item.id === mode ? 'primary' : 'secondary'}
          aria-pressed={item.id === mode}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </Button>
      ))}
    </div>
  );
}
