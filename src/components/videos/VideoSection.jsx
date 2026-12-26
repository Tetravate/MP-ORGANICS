import { ArrowRight, PlayCircle } from '@phosphor-icons/react';
import Button from '../common/Button';
import SectionHeading from '../common/SectionHeading';
import YouTubeEmbed from './YouTubeEmbed';
import { getVideoSettings } from '../../services/contentService';
import { useLanguage } from '../../context/LanguageContext';
import { localizeVideos } from '../../i18n/localize';

export default function VideoSection() {
  const { lang, t } = useLanguage();
  const videos = localizeVideos(getVideoSettings(), lang);

  if (!videos.enabled) {
    return null;
  }

  return (
    <section className="section-padding border-t border-[#224229]/12 bg-white/70">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <SectionHeading
              eyebrow={lang === 'ta' ? 'வீடியோ புதுப்பிப்புகள்' : 'Video Updates'}
              title={videos.heading}
              description={videos.description}
            />
            <div className="mt-6">
              <Button to="/videos" variant="secondary" size="md" className="w-full sm:w-auto">
                <PlayCircle size={18} weight="bold" className="text-[#FF6F61]" aria-hidden="true" />
                <span>{t('cta.openVideos')}</span>
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            {videos.playlistId || videos.videoId ? (
              <div className="overflow-hidden rounded-2xl border border-[#224229]/12 bg-white p-2 shadow-sm sm:p-3">
                <YouTubeEmbed
                  playlistId={videos.playlistId}
                  videoId={videos.videoId}
                  title={videos.heading}
                />
              </div>
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center rounded-2xl border border-[#224229]/15 bg-[#F8F4E3] p-6 text-center">
                <PlayCircle size={40} className="text-[#FF6F61]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-semibold text-[#224229]">
                  {lang === 'ta' ? 'வீடியோக்கள் விரைவில்' : 'Videos Coming Soon'}
                </p>
                <p className="mt-1 max-w-sm text-sm text-[#252A24]/75">
                  {lang === 'ta'
                    ? 'Pages CMS-இல் YouTube இணைப்பைச் சேர்க்கும்போது இங்கே காட்டப்படும்.'
                    : 'Add a YouTube video link or playlist ID in Pages CMS to feature it here.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
