import type { SearchMode } from '@orbita/contracts';
import { Button } from '../../../shared/ui/Button';

const MODES: { id: SearchMode; label: string }[] = [
  { id: 'library', label: 'Archivo NASA' },
  { id: 'mars', label: 'Rovers en Marte' },
];

interface ModeTabsProps {
  mode: SearchMode;
  onChange: (mode: SearchMode) => void;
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
