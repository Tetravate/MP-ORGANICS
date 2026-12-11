import { ArrowSquareOut } from '@phosphor-icons/react';
import YouTubeEmbed from './YouTubeEmbed';

export default function VideoCard({
  playlistId = '',
  videoId = '',
  title = 'MP ORGANICS Video Playlist',
  description = '',
}) {
  const youtubeUrl = playlistId
    ? `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}`
    : videoId
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`
      : '';

  return (
    <article className="overflow-hidden rounded-2xl border border-[#224229]/12 bg-white p-4 shadow-sm sm:p-6">
      <YouTubeEmbed playlistId={playlistId} videoId={videoId} title={title} />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {title ? (
            <h3 className="font-display text-lg font-semibold text-[#224229]">{title}</h3>
          ) : null}
          {description ? (
            <p className="mt-1 text-sm leading-relaxed text-[#252A24]/80">{description}</p>
          ) : null}
        </div>

        {youtubeUrl ? (
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#224229] transition-colors hover:text-[#FF6F61]"
          >
            <span>Open on YouTube</span>
            <ArrowSquareOut size={16} weight="bold" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
