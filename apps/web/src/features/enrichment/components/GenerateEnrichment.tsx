import { Button } from '../../../shared/ui/Button';
import { Spinner } from '../../../shared/ui/Spinner';

interface GenerateEnrichmentProps {
  isGenerating: boolean;
  errorMessage?: string;
  onGenerate: () => void;
}

/** Generating is always a click, never automatic: it spends a limited quota. */
export function GenerateEnrichment({
  isGenerating,
  errorMessage,
  onGenerate,
}: GenerateEnrichmentProps) {
  if (isGenerating) {
    return (
      <div className="flex flex-col items-center gap-1">
        <Spinner label="Generando contexto" />
        <p className="text-muted text-sm">
          La IA está mirando la imagen. Puede tardar varios segundos.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-2">
      {errorMessage && (
        <p role="alert" className="text-danger">
          {errorMessage}
        </p>
      )}
      <Button onClick={onGenerate}>{errorMessage ? 'Reintentar' : 'Generar contexto'}</Button>
    </div>
  );
}
