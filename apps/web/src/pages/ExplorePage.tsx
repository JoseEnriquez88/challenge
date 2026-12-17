import { CompareToggle } from '../features/comparison';
import { Explorer } from '../features/explore';
import { SaveImageAction } from './SaveImageAction';
import { SessionOnly } from './SessionOnly';

export default function ExplorePage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold sm:text-3xl">Explorar</h1>
      <Explorer
        guardDescribe={(content) => (
          <SessionOnly title="Iniciá sesión para buscar describiendo">{content}</SessionOnly>
        )}
        renderActions={(image) => (
          <>
            <SaveImageAction image={image} />
            <CompareToggle image={image} />
          </>
        )}
      />
    </div>
  );
}
