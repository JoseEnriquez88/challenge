import { useState } from 'react';
import { Link } from 'react-router';
import { Button } from '../../../shared/ui/Button';
import { Dialog } from '../../../shared/ui/Dialog';
import { CollectionPicker } from './CollectionPicker';

interface SaveToCollectionButtonProps {
  imageId: string;
  savedIn?: string[];
  /** Given for a visitor without session: saving takes them to sign in. */
  loginHref?: string;
  disabled?: boolean;
}

export function SaveToCollectionButton({
  imageId,
  savedIn = [],
  loginHref,
  disabled,
}: SaveToCollectionButtonProps) {
  const [open, setOpen] = useState(false);

  if (loginHref) {
    return (
      <Link
        to={loginHref}
        className="rounded-card border-line bg-surface text-ink hover:border-accent inline-flex min-h-11 items-center justify-center border px-4 font-medium"
      >
        Guardar
      </Link>
    );
  }

  return (
    <>
      <Button variant="secondary" disabled={disabled} onClick={() => setOpen(true)}>
        {savedIn.length > 0 ? 'Guardada' : 'Guardar'}
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <Dialog.Title>Guardar en colecciones</Dialog.Title>
        <Dialog.Body>
          <CollectionPicker imageId={imageId} savedIn={savedIn} />
        </Dialog.Body>
        <Dialog.Actions>
          <Button onClick={() => setOpen(false)}>Listo</Button>
        </Dialog.Actions>
      </Dialog>
    </>
  );
}
