import SeoHead from '../components/common/SeoHead';
import VideoGallery from '../components/videos/VideoGallery';
import ContactCTA from '../components/home/ContactCTA';
import { EmptyState } from '../components/common/StateMessage';
import { getHomepageContent, getVideoSettings } from '../services/contentService';

export default function Videos() {
  const videos = getVideoSettings();
  const homepage = getHomepageContent();

  if (!videos.enabled) {
    return (
      <>
        <SeoHead
          title="Videos"
          description="MP ORGANICS video updates."
        />
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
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

      <section className="border-b border-[#234B2C]/10 bg-[#FAF8F0] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#234B2C] sm:text-5xl">
            {videos.heading}
          </h1>
          {videos.description ? (
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#252A24]/80 sm:text-lg">
              {videos.description}
            </p>
          ) : null}
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <VideoGallery
            playlistId={videos.playlistId}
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
