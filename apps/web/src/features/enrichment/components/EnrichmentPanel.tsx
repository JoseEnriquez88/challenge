import { AI_CONTEXT_TITLE } from '@orbita/contracts';
import { AiPanel, type AiPanelSession } from '../../../shared/ui/AiPanel';
import { AsyncContent } from '../../../shared/ui/AsyncContent';
import { GenerateWithAi } from '../../../shared/ui/GenerateWithAi';
import { useEnrichment } from '../hooks/useEnrichment';
import { EnrichmentContent } from './EnrichmentContent';

export function EnrichmentPanel({ imageId, ...session }: AiPanelSession & { imageId: string }) {
  return (
    <AiPanel
      title={AI_CONTEXT_TITLE}
      loginLabel="Iniciá sesión para ver el contexto con IA"
      {...session}
    >
      <Enrichment imageId={imageId} />
    </AiPanel>
  );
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
        <GenerateWithAi
          label="Generar contexto"
          busyLabel="Generando contexto"
          busyHint="La IA está mirando la imagen. Puede tardar varios segundos."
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
