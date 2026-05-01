import { useEffect, useRef } from 'react';
import { trackSectionView } from '../api/analyticsApi';
import { getSessionId } from '../utils/session';

export default function useTrackSectionView({ page, section, threshold = 0.35 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return undefined;

    let sent = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !sent) {
          sent = true;
          trackSectionView({
            page,
            section,
            sessionId: getSessionId(),
            referrer: document.referrer || ''
          }).catch(() => {});
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [page, section, threshold]);

  return ref;
}
