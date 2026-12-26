import SeoHead from '../components/common/SeoHead';
import VideoGallery from '../components/videos/VideoGallery';
import ContactCTA from '../components/home/ContactCTA';
import { EmptyState } from '../components/common/StateMessage';
import { getHomepageContent, getVideoSettings } from '../services/contentService';
import { useLanguage } from '../context/LanguageContext';
import { localizeHomepage, localizeVideos } from '../i18n/localize';

export default function Videos() {
  const { lang } = useLanguage();
  const videos = localizeVideos(getVideoSettings(), lang);
  const homepage = localizeHomepage(getHomepageContent(), lang);

  if (!videos.enabled) {
    return (
      <>
        <SeoHead
          title="Videos"
          description="MP ORGANICS video updates."
        />
        <section className="section-padding">
          <div className="site-container max-w-3xl">
            <EmptyState
              title="Videos Section Unavailable"
              description="The video gallery is currently disabled in site settings."
              actionLabel="Explore Products"
              actionTo="/products"
            />
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title={videos.heading || 'Videos'}
        description={videos.description || 'Explore videos from MP ORGANICS.'}
      />

      <section className="page-header-padding border-b border-[#224229]/12 bg-[#F8F4E3]">
        <div className="site-container">
          <h1 className="heading-page font-bold text-[#224229]">
            {videos.heading}
          </h1>
          {videos.description ? (
            <p className="text-lead mt-3 max-w-2xl text-[#252A24]/80">
              {videos.description}
            </p>
          ) : null}
        </div>
      </section>

      <section className="section-padding">
        <div className="site-container">
          <VideoGallery
            playlistId={videos.playlistId}
            videoId={videos.videoId}
            maxVideos={videos.maxVideos}
            hasInvalidPlaylistId={videos.hasInvalidPlaylistId}
            heading={videos.heading}
          />
        </div>
      </section>

      <ContactCTA data={homepage.contactCta} />
    </>
  );
}
