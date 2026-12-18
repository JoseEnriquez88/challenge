import { LIBRARY_QUERY_MAX_LENGTH } from '@orbita/contracts';
import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { DemoExhibitionLink } from '../features/exhibition';
import { Button } from '../shared/ui/Button';
import { Input } from '../shared/ui/Input';

const STEPS = [
  {
    title: 'Explora',
    text: 'Busca en el archivo de NASA y en las fotos de los rovers en Marte, o describe lo que quieres ver.',
    to: '/explorar',
    action: 'Ir a explorar',
  },
  {
    title: 'Colecciona',
    text: 'Guarda imágenes en colecciones con notas y tags, recórrelas en el tiempo y expórtalas a PDF.',
    to: '/colecciones',
    action: 'Ver tus colecciones',
  },
  {
    title: 'Entiende',
    text: 'Pide a la IA contexto sobre una imagen o una comparación entre varias.',
    to: '/explorar?q=nebula',
    action: 'Probar con una nebulosa',
  },
];

export default function HomePage() {
  const [text, setText] = useState('');
  const navigate = useNavigate();

  function search(event: FormEvent) {
    event.preventDefault();
    const q = text.trim();
    void navigate(q ? `/explorar?${new URLSearchParams({ q })}` : '/explorar');
  }

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col items-start gap-4 py-4 sm:py-10">
        <h1 className="max-w-3xl text-3xl font-bold sm:text-5xl">
          Explora, colecciona y entiende las imágenes de la NASA
        </h1>
        <p className="text-muted max-w-prose">
          Órbita reúne las fotografías públicas de NASA para que crees tus propias colecciones y las
          conviertas en exhibiciones. Para buscar no hace falta una cuenta.
        </p>
        <form
          role="search"
          onSubmit={search}
          className="flex w-full max-w-xl flex-col gap-2 sm:flex-row sm:items-end"
        >
          <div className="flex-1">
            <Input
              label="Buscar en el archivo (en inglés)"
              type="search"
              maxLength={LIBRARY_QUERY_MAX_LENGTH}
              placeholder="nebula, apollo 11…"
              className="w-full"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
          </div>
          <Button type="submit">Buscar</Button>
        </form>
        <DemoExhibitionLink />
      </header>

      <ul className="grid gap-3 md:grid-cols-3">
        {STEPS.map((step) => (
          <li key={step.title} className="rounded-card border-line bg-surface border p-5">
            <h2 className="text-lg font-semibold">{step.title}</h2>
            <p className="text-muted mt-2">{step.text}</p>
            <Link to={step.to} className="text-accent mt-3 inline-block underline">
              {step.action}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
