import { useLocation } from 'react-router';
import { loginPath, useSession } from '../features/auth';
import { EnrichmentPanel } from '../features/enrichment';

/** Joins the session with the AI panel. */
export function ImageContext({ imageId }: { imageId: string }) {
  const { status } = useSession();
  const location = useLocation();

  return (
    <EnrichmentPanel
      key={imageId}
      imageId={imageId}
      loginHref={
        status === 'anonymous' ? loginPath(location.pathname + location.search) : undefined
      }
      ready={status === 'authenticated'}
    />
  );
}
