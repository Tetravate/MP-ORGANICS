import VideoCard from './VideoCard';
import Loading from '../common/Loading';
import { EmptyState, ErrorState } from '../common/StateMessage';

export default function VideoGallery({
  playlistId = '',
  videoId = '',
  videos = [],
  maxVideos = 3,
  loading = false,
  error = '',
  hasInvalidPlaylistId = false,
  heading = 'MP ORGANICS Video',
}) {
  if (loading) {
    return <Loading cards={Math.min(maxVideos, 3)} />;
  }

  if (error || hasInvalidPlaylistId) {
    return (
      <ErrorState
        title="Unable to load videos"
        description={
          error ||
          'The configured YouTube link or playlist ID appears invalid. Please verify it in Pages CMS.'
        }
        actionLabel="Contact Us"
        actionTo="/contact"
      />
    );
  }

  const cappedVideos = Array.isArray(videos)
    ? videos.slice(0, Math.min(Math.max(Number(maxVideos) || 3, 1), 3))
    : [];

  if (cappedVideos.length > 0) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cappedVideos.map((video, index) => (
          <VideoCard
            key={video.videoId || index}
            videoId={video.videoId}
            title={video.title}
            description={video.description}
          />
        ))}
      </div>
    );
  }

  if (playlistId) {
    return (
      <div className="mx-auto max-w-5xl xl:max-w-6xl">
        <VideoCard
          playlistId={playlistId}
          title={heading}
          description={`Showing the MP ORGANICS YouTube playlist (maintained up to ${Math.min(maxVideos, 3)} videos). Use the player menu to switch between playlist videos.`}
        />
      </div>
    );
  }

  if (videoId) {
    return (
      <div className="mx-auto max-w-5xl xl:max-w-6xl">
        <VideoCard
          videoId={videoId}
          title={heading}
          description="Sample YouTube video preview — replace this link or add your playlist ID anytime in Pages CMS."
        />
      </div>
    );
  }

  return (
    <EmptyState
      title="Videos Coming Soon"
      description="Once the MP ORGANICS YouTube link or playlist ID is added in Pages CMS, videos will appear here automatically."
      actionLabel="Explore Products"
      actionTo="/products"
    />
  );
}
