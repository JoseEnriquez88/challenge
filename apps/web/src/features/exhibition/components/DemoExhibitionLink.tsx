import { DEMO_EXHIBITION_SLUG } from '@orbita/contracts';
import { LinkButton } from '../../../shared/ui/Button';
import { useGetPublicExhibitionQuery } from '../api';

/** Nothing is shown where the demo exhibition is not published, or while that is unknown. */
export function DemoExhibitionLink() {
  const { data } = useGetPublicExhibitionQuery(DEMO_EXHIBITION_SLUG);
  if (!data) return null;

  return (
    <LinkButton variant="secondary" to={`/exhibiciones/${DEMO_EXHIBITION_SLUG}`}>
      Ver la exhibición «{data.title}»
    </LinkButton>
  );
}
