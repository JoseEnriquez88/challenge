import type { CreateCollectionRequest } from '@orbita/contracts';
import { readApiProblem } from '../../../shared/api/apiProblem';
import { useToast } from '../../../shared/ui/Toast';
import { useAddCollectionItemMutation, useRemoveCollectionItemMutation } from '../api';
import { useCollectionList } from './useCollectionList';

/** The collections offered for an image, and putting it in or taking it out of them. */
export function useCollectionPicker(imageId: string) {
  const list = useCollectionList();
  const [addItem, added] = useAddCollectionItemMutation();
  const [removeItem, removed] = useRemoveCollectionItemMutation();
  const toast = useToast();
  const failure = added.error ?? removed.error;

  async function setSaved(collectionId: string, saved: boolean) {
    added.reset();
    removed.reset();
    try {
      await (saved ? addItem : removeItem)({ collectionId, imageId }).unwrap();
    } catch (error) {
      toast(readApiProblem(error).message);
    }
  }

  return {
    data: list.data,
    isError: list.isError,
    retry: list.retry,
    saveError: failure ? readApiProblem(failure).message : null,
    setSaved: (collectionId: string, saved: boolean) => void setSaved(collectionId, saved),
    async createAndSave(values: CreateCollectionRequest) {
      const collection = await list.create(values);
      void setSaved(collection.id, true);
    },
  };
}
