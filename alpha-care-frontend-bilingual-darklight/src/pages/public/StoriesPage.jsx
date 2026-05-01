import SectionTitle from '../../components/SectionTitle';
import StoryRail from '../../components/StoryRail';
import useTrackPageVisit from '../../hooks/useTrackPageVisit';
import { useLanguage } from '../../context/LanguageContext';

export default function StoriesPage() {
  const { t } = useLanguage();
  useTrackPageVisit('stories');
  return (
    <div className="pt-32">
      <div className="px-6 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow={t('stories.eyebrow')} title={t('stories.pageTitle')} description={t('stories.pageDesc')} align="left" />
        </div>
      </div>
      <StoryRail />
    </div>
  );
}
