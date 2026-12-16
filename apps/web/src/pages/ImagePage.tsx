import { Link, useLocation, useParams } from 'react-router';
import { ImageDetail } from '../features/explore';
import { SaveImageAction } from './SaveImageAction';

export default function ImagePage() {
  const { id = '' } = useParams();
  const state = useLocation().state as { search?: string } | null;

  return (
    <div className="flex flex-col gap-4">
      <Link to={`/explorar${state?.search ?? ''}`} className="text-accent self-start">
        ← Volver a explorar
      </Link>
      <ImageDetail id={id} renderActions={(image) => <SaveImageAction image={image} />} />
    </div>
  );
}
