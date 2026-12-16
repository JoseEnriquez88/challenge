import { Explorer } from '../features/explore';

export default function ExplorePage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold sm:text-3xl">Explorar</h1>
      <Explorer />
    </div>
  );
}
