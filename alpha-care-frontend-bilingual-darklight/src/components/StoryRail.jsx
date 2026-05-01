import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { getPublicStories, incrementStoryView } from '../api/storiesApi';
import { useLanguage } from '../context/LanguageContext';

export default function StoryRail({ limit }) {
  const { t } = useLanguage();
  const [stories, setStories] = useState([]);
  const [activeStory, setActiveStory] = useState(null);

  useEffect(() => {
    getPublicStories().then((data) => setStories(limit ? data.slice(0, limit) : data)).catch(() => setStories([]));
  }, [limit]);

  const openStory = async (story) => {
    setActiveStory(story);
    if (story?._id) incrementStoryView(story._id).catch(() => {});
  };

  return (
    <section className="px-6 py-24 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow={t('stories.eyebrow')} title={t('stories.title')} description={t('stories.desc')} />
        {stories.length === 0 ? (
          <div className="mt-10 panel-card rounded-[28px] p-8 text-center text-muted shadow-soft">{t('stories.empty')}</div>
        ) : (
          <div className="story-scrollbar mt-10 flex gap-5 overflow-x-auto pb-2">
            {stories.map((story, index) => (
              <motion.button key={story._id || index} type="button" onClick={() => openStory(story)} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="group min-w-[300px] max-w-[300px] overflow-hidden rounded-[28px] bg-alpha-dark text-left text-white shadow-glow">
                <div className="relative aspect-[9/16] bg-slate-900">
                  <video src={story.videoUrl} className="h-full w-full object-cover opacity-90 transition group-hover:scale-[1.03]" muted playsInline />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur"> <PlayCircle size={14} /> {t('stories.watch')}</div>
                    <h3 className="mt-3 text-xl font-bold">{story.title}</h3>
                    {story.description ? <p className="mt-2 text-sm text-white/80">{story.description}</p> : null}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {activeStory ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/85 p-4" onClick={() => setActiveStory(null)}>
          <div className="w-full max-w-md overflow-hidden rounded-[28px] bg-black shadow-glow" onClick={(e) => e.stopPropagation()}>
            <video src={activeStory.videoUrl} className="aspect-[9/16] w-full" controls autoPlay playsInline />
          </div>
        </div>
      ) : null}
    </section>
  );
}
