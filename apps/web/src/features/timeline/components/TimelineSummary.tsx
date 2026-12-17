import type { TimelineGroup, TimelineScale } from '@orbita/contracts';
import { periodLabel } from '../lib/periodLabel';

interface TimelineSummaryProps {
  groups: TimelineGroup[];
  scale: TimelineScale;
  activePeriod: string | null | undefined;
  onJump: (period: string | null) => void;
}

/** How many images each period has, to jump to one. */
export function TimelineSummary({ groups, scale, activePeriod, onJump }: TimelineSummaryProps) {
  return (
    <nav aria-label="Períodos">
      <ul className="flex gap-2 overflow-x-auto p-1">
        {groups.map((group) => (
          <li key={group.period ?? ''} className="shrink-0">
            <button
              type="button"
              className="rounded-card border-line bg-surface hover:border-accent aria-[current]:border-accent aria-[current]:text-accent min-h-11 border px-3 text-sm transition-colors"
              aria-current={group.period === activePeriod ? 'true' : undefined}
              onClick={() => onJump(group.period)}
            >
              {periodLabel(group.period, scale)} <span className="text-muted">({group.count})</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
