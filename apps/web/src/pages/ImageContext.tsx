import { useLocation } from 'react-router';
import { loginPath, useSession } from '../features/auth';
import { EnrichmentPanel } from '../features/enrichment';
import { ImageTags } from '../features/tags';

/** Joins the session with what the detail page shows under the NASA data. */
export function ImageContext({ imageId }: { imageId: string }) {
  const { status, retryRestore } = useSession();
  const location = useLocation();

  return (
    <>
      {status === 'authenticated' && <ImageTags key={`tags-${imageId}`} imageId={imageId} />}
      <EnrichmentPanel
        key={imageId}
        imageId={imageId}
        loginHref={
          status === 'anonymous' ? loginPath(location.pathname + location.search) : undefined
        }
        ready={status === 'authenticated'}
        onRetrySession={status === 'unavailable' ? retryRestore : undefined}
      />
    </>
  );
}
