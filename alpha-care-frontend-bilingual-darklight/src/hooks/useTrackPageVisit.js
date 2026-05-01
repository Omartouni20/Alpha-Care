import { useEffect } from 'react';
import { trackVisit } from '../api/analyticsApi';
import { getSessionId } from '../utils/session';

export default function useTrackPageVisit(page) {
  useEffect(() => {
    trackVisit({
      page,
      sessionId: getSessionId(),
      referrer: document.referrer || ''
    }).catch(() => {});
  }, [page]);
}
