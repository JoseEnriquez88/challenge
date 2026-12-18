import type { ReactNode } from 'react';
import { LinkButton } from '../../../shared/ui/Button';

/** Pieces the chapters are written with, so all of them look the same. */

export function P({ children }: { children: ReactNode }) {
  return <p className="text-muted max-w-prose">{children}</p>;
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="text-muted marker:text-accent max-w-prose list-disc space-y-1.5 pl-5">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

/** Actions the reader does in order. */
export function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="text-muted marker:text-accent max-w-prose list-decimal space-y-1.5 pl-5">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ol>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    // Focusable, so a wide table can also be scrolled with the keyboard.
    <div
      role="group"
      aria-label={`Tabla: ${head.join(', ')}`}
      tabIndex={0}
      className="rounded-card border-line overflow-x-auto border"
    >
      <table className="w-full min-w-96 text-left text-sm">
        <thead className="bg-surface">
          <tr>
            {head.map((title) => (
              <th key={title} scope="col" className="px-3 py-2 font-semibold">
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-line border-t align-top">
              {row.map((cell, column) => (
                <td key={column} className="text-muted px-3 py-2">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-card border-accent bg-surface max-w-prose border-l-4 p-4">
      <p className="font-semibold">{title}</p>
      <div className="text-muted mt-1">{children}</div>
    </div>
  );
}

/** Buttons that take the reader to the screen being explained. */
export function TryIt({ links }: { links: [label: string, to: string][] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {links.map(([label, to]) => (
        <LinkButton key={to} to={to} variant="secondary">
          {label}
        </LinkButton>
      ))}
    </div>
  );
}
