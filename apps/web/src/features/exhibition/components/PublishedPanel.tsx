import { useState } from 'react';
import { readApiProblem } from '../../../shared/api/apiProblem';
import { Button } from '../../../shared/ui/Button';
import { Dialog } from '../../../shared/ui/Dialog';
import { useToast } from '../../../shared/ui/Toast';
import { useWithdrawExhibitionMutation } from '../api';

/** The address of a published exhibition, and how to take it down. */
export function PublishedPanel({ collectionId, slug }: { collectionId: string; slug: string }) {
  const [confirming, setConfirming] = useState(false);
  const [withdraw, { isLoading }] = useWithdrawExhibitionMutation();
  const toast = useToast();
  const link = `${window.location.origin}/exhibiciones/${slug}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      toast('Enlace copiado');
    } catch {
      toast('No pudimos copiarlo. Seleccioná el enlace y copialo a mano');
    }
  }

  async function confirm() {
    try {
      await withdraw(collectionId).unwrap();
      toast('Exhibición retirada');
    } catch (error) {
      toast(readApiProblem(error).message);
    }
    setConfirming(false);
  }

  return (
    <section
      aria-label="Exhibición publicada"
      className="rounded-card border-line bg-surface flex flex-col gap-3 border p-4"
    >
      <p className="font-medium">Publicada. Cualquiera con este enlace puede verla:</p>
      <a href={link} target="_blank" rel="noreferrer" className="text-accent break-all underline">
        {link}
      </a>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={copy}>
          Copiar enlace
        </Button>
        <Button variant="secondary" onClick={() => setConfirming(true)}>
          Retirar
        </Button>
      </div>

      <Dialog open={confirming} onClose={() => setConfirming(false)}>
        <Dialog.Title>Retirar la exhibición</Dialog.Title>
        <Dialog.Body>El enlace deja de funcionar de inmediato. La colección no cambia.</Dialog.Body>
        <Dialog.Actions>
          <Button variant="secondary" onClick={() => setConfirming(false)}>
            Cancelar
          </Button>
          <Button onClick={confirm} disabled={isLoading}>
            {isLoading ? 'Retirando…' : 'Retirar'}
          </Button>
        </Dialog.Actions>
      </Dialog>
    </section>
  );
}
