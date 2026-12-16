import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Spinner } from '../../../shared/ui/Spinner';
import { useEnrichment } from '../hooks/useEnrichment';
import { AsyncContent } from '../../../shared/ui/AsyncContent';
import { EnrichmentContent } from './EnrichmentContent';
import { GenerateEnrichment } from './GenerateEnrichment';

interface EnrichmentPanelProps {
  imageId: string;
  /** Set when there is no session: the panel only invites to sign in. */
  loginHref?: string;
  /** False while the session is being recovered. */
  ready: boolean;
}

export function EnrichmentPanel({ imageId, loginHref, ready }: EnrichmentPanelProps) {
  if (loginHref) {
    return (
      <Frame>
        <Link to={loginHref} className="text-accent underline">
          Iniciá sesión para ver el contexto con IA
        </Link>
      </Frame>
    );
  }

  return <Frame>{ready ? <Enrichment imageId={imageId} /> : <Spinner />}</Frame>;
}

function Enrichment({ imageId }: { imageId: string }) {
  const { enrichment, isError, errorMessage, retry, generate, isGenerating, generationError } =
    useEnrichment(imageId);

  return (
    <AsyncContent
      data={enrichment}
      isError={isError}
      errorMessage={errorMessage}
      onRetry={retry}
      isEmpty={(data) => data === null}
      empty={
        <GenerateEnrichment
          isGenerating={isGenerating}
          errorMessage={generationError}
          onGenerate={generate}
        />
      }
    >
      {(data) => data && <EnrichmentContent enrichment={data} />}
    </AsyncContent>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <section
      aria-labelledby="enrichment-title"
      className="rounded-card border-line bg-surface flex flex-col gap-3 border p-4"
    >
      <header>
        <h2 id="enrichment-title" className="text-lg font-bold">
          Contexto con IA
        </h2>
        <p className="text-muted text-sm">
          Lo escribe un modelo de IA y puede equivocarse. No son datos de NASA.
        </p>
      </header>
      {children}
    </section>
  );
}
