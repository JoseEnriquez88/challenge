import { readApiProblem } from '../../../shared/api/apiProblem';
import { useToast } from '../../../shared/ui/Toast';
import { useRemoveCollectionItemMutation, useUpdateCollectionItemMutation } from '../api';

/** Changes to the images of a collection. */
export function useCollectionItems(collectionId: string) {
  const [updateItem] = useUpdateCollectionItemMutation();
  const [removeItem] = useRemoveCollectionItemMutation();
  const toast = useToast();

  /** The cache is already updated; on failure it goes back and the person is told. */
  async function report(request: { unwrap: () => Promise<unknown> }) {
    try {
      await request.unwrap();
    } catch (error) {
      toast(readApiProblem(error).message);
    }
  }

  return {
    move: (imageId: string, position: number) =>
      void report(updateItem({ collectionId, imageId, position })),
    saveNote: (imageId: string, note: string) =>
      void report(updateItem({ collectionId, imageId, note })),
    remove: (imageId: string) => void report(removeItem({ collectionId, imageId })),
  };
}
