import { Button } from './Button';
import { Spinner } from './Spinner';

interface GenerateWithAiProps {
  label: string;
  busyLabel: string;
  busyHint: string;
  isGenerating: boolean;
  errorMessage?: string;
  onGenerate: () => void;
}

/** Generating is always a click, never automatic: it spends a limited quota. */
export function GenerateWithAi({
  label,
  busyLabel,
  busyHint,
  isGenerating,
  errorMessage,
  onGenerate,
}: GenerateWithAiProps) {
  if (isGenerating) {
    return (
      <div className="flex flex-col items-center gap-1">
        <Spinner label={busyLabel} />
        <p className="text-muted text-sm">{busyHint}</p>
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
      <Button onClick={onGenerate}>{errorMessage ? 'Reintentar' : label}</Button>
    </div>
  );
}
