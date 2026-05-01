import HeroSection from '../../components/HeroSection';
import FeaturesSection from '../../components/FeaturesSection';
import StatsStrip from '../../components/StatsStrip';
import StoryRail from '../../components/StoryRail';
import ContactCTA from '../../components/ContactCTA';
import SectionTracker from '../../components/SectionTracker';
import useTrackPageVisit from '../../hooks/useTrackPageVisit';

export default function HomePage() {
  useTrackPageVisit('home');
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <SectionTracker page="home" section="features"><FeaturesSection /></SectionTracker>
      <SectionTracker page="home" section="stories"><StoryRail limit={6} /></SectionTracker>
      <SectionTracker page="home" section="contact_cta"><ContactCTA /></SectionTracker>
    </>
  );
}
