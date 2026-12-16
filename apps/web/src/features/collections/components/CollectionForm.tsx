import {
  COLLECTION_DESCRIPTION_MAX_LENGTH,
  COLLECTION_NAME_MAX_LENGTH,
  type CreateCollectionRequest,
  createCollectionRequestSchema,
} from '@orbita/contracts';
import { type FormEvent, useState } from 'react';
import { readApiProblem } from '../../../shared/api/apiProblem';
import { useSchemaForm } from '../../../shared/hooks/useSchemaForm';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';
import { Textarea } from '../../../shared/ui/Textarea';

interface CollectionFormProps {
  initial?: CreateCollectionRequest;
  submitLabel: string;
  /** Rejects with the API error, which the form shows. */
  onSubmit: (values: CreateCollectionRequest) => Promise<void>;
  onCancel?: () => void;
}

export function CollectionForm({
  initial = { name: '', description: '' },
  submitLabel,
  onSubmit,
  onCancel,
}: CollectionFormProps) {
  const form = useSchemaForm(createCollectionRequestSchema, initial);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);

    const values = form.validate();
    if (!values) return;

    setSaving(true);
    try {
      await onSubmit(values);
    } catch (error) {
      const problem = readApiProblem(error);
      form.setFieldErrors(problem.fields);
      setFormError(problem.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="text-ink flex flex-col gap-3">
      <Input
        label="Nombre"
        maxLength={COLLECTION_NAME_MAX_LENGTH}
        value={form.values.name}
        error={form.errors.name}
        onChange={(event) => form.setField('name', event.target.value)}
      />
      <Textarea
        label="Descripción (opcional)"
        maxLength={COLLECTION_DESCRIPTION_MAX_LENGTH}
        value={form.values.description}
        error={form.errors.description}
        onChange={(event) => form.setField('description', event.target.value)}
      />
      {formError && (
        <p role="alert" className="text-danger text-sm">
          {formError}
        </p>
      )}
      <div className="flex flex-wrap justify-end gap-3">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel}>
            Cancelar
          </Button>
        )}
        <Button type="submit" disabled={saving}>
          {saving ? 'Guardando…' : submitLabel}
        </Button>
      </div>
    </form>
  );
}
