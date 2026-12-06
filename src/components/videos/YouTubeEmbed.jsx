import { useState } from 'react';
import { ArrowSquareOut, PlayCircle } from '@phosphor-icons/react';
import Button from '../common/Button';

export default function YouTubeEmbed({
  playlistId = '',
  videoId = '',
  title = 'MP ORGANICS YouTube Video',
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const embedUrl = playlistId
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(playlistId)}&rel=0`
    : videoId
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0`
      : '';

  const fallbackWatchUrl = playlistId
    ? `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}`
    : videoId
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`
      : '';

  if (!embedUrl) {
    return null;
  }

  if (hasError) {
    return (
      <div
        role="alert"
        className="flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-[#234B2C]/15 bg-[#FAF8F0] p-6 text-center"
      >
        <PlayCircle size={36} className="text-[#234B2C]/70" aria-hidden="true" />
        <p className="mt-3 font-display text-base font-semibold text-[#234B2C]">
          Video playback unavailable here
        </p>
        <p className="mt-1 max-w-md text-sm text-[#252A24]/75">
          Embedding may be restricted or your connection blocked the player.
        </p>
        {fallbackWatchUrl ? (
          <div className="mt-4">
            <Button href={fallbackWatchUrl} external variant="secondary" size="sm">
              <span>Watch on YouTube</span>
              <ArrowSquareOut size={16} weight="bold" aria-hidden="true" />
            </Button>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#234B2C]/10">
      {!isLoaded ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#E8DFA5]/35 animate-pulse"
        >
          <PlayCircle size={40} className="text-[#234B2C]/60" />
          <span className="text-xs font-medium text-[#234B2C]/75">Loading video player...</span>
        </div>
      ) : null}

      <iframe
        src={embedUrl}
        title={title}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="relative z-10 h-full w-full border-0"
      />
    </div>
  );
}
