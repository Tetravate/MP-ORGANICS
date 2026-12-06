import { ArrowRight } from '@phosphor-icons/react';
import Button from '../common/Button';
import SectionHeading from '../common/SectionHeading';
import VideoGallery from './VideoGallery';
import { getVideoSettings } from '../../services/contentService';

export default function VideoSection() {
  const videos = getVideoSettings();

  if (!videos.enabled) {
    return null;
  }

  return (
    <section className="border-t border-[#234B2C]/10 bg-[#E8DFA5]/20 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading title={videos.heading} description={videos.description} />
          <div className="shrink-0">
            <Button to="/videos" variant="secondary" size="md">
              <span>View All Videos</span>
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="mt-10">
          <VideoGallery
            playlistId={videos.playlistId}
            maxVideos={videos.maxVideos}
            hasInvalidPlaylistId={videos.hasInvalidPlaylistId}
            heading={videos.heading}
          />
        </div>
      </div>
    </section>
  );
}
