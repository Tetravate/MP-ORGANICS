import { useState } from 'react';
import { ArrowSquareOut, Play, PlayCircle } from '@phosphor-icons/react';
import Button from '../common/Button';

export default function YouTubeEmbed({
  playlistId = '',
  videoId = '',
  title = 'MP ORGANICS YouTube Video',
}) {
  const [activated, setActivated] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const embedUrl = playlistId
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(playlistId)}&rel=0&autoplay=1`
    : videoId
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0&autoplay=1`
      : '';

  const fallbackWatchUrl = playlistId
    ? `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}`
    : videoId
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`
      : '';

  const thumbnailUrl = videoId
    ? `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`
    : '';

  if (!embedUrl) {
    return null;
  }

  if (hasError) {
    return (
      <div
        role="alert"
        className="flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-[#224229]/15 bg-[#F8F4E3] p-6 text-center"
      >
        <PlayCircle size={36} className="text-[#FF6F61]" aria-hidden="true" />
        <p className="mt-3 font-display text-base font-semibold text-[#224229]">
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

  if (!activated) {
    return (
      <button
        type="button"
        onClick={() => setActivated(true)}
        aria-label={`Play ${title}`}
        className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl bg-[#224229] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#224229]"
      >
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={title}
            loading="lazy"
            decoding="async"
            width="480"
            height="360"
            className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.03] group-hover:opacity-100"
          />
        ) : (
          <div className="h-full w-full bg-[#224229]" />
        )}
        <div className="absolute inset-0 bg-[#224229]/25 transition-colors group-hover:bg-[#224229]/15" />
        <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF6F61] text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
          <Play size={28} weight="fill" aria-hidden="true" className="ml-0.5" />
        </span>
      </button>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#224229]/10">
      {!isLoaded ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#F8F4E3] animate-pulse"
        >
          <PlayCircle size={40} className="text-[#FF6F61]" />
          <span className="text-xs font-medium text-[#224229]/75">Loading video player...</span>
        </div>
      ) : null}

      <iframe
        src={embedUrl}
        title={title}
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
