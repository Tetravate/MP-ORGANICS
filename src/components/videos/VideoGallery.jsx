import VideoCard from './VideoCard';
import Loading from '../common/Loading';
import { EmptyState, ErrorState } from '../common/StateMessage';

export default function VideoGallery({
  playlistId = '',
  videos = [],
  maxVideos = 3,
  loading = false,
  error = '',
  hasInvalidPlaylistId = false,
  heading = 'MP ORGANICS Video Playlist',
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
          'The configured YouTube playlist ID appears invalid. Please verify the playlist ID in Pages CMS.'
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

  if (!playlistId) {
    return (
      <EmptyState
        title="Videos Coming Soon"
        description="Once the MP ORGANICS YouTube playlist ID is added in Pages CMS, up to 3 latest playlist videos will appear here automatically."
        actionLabel="Explore Products"
        actionTo="/products"
      />
    );
  }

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
