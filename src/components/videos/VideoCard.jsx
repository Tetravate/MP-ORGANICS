import { ArrowSquareOut } from '@phosphor-icons/react';
import YouTubeEmbed from './YouTubeEmbed';
import { useLanguage } from '../../context/LanguageContext';

export default function VideoCard({
  playlistId = '',
  videoId = '',
  title = 'MP ORGANICS Video Playlist',
  description = '',
}) {
  const { lang } = useLanguage();
  const youtubeUrl = playlistId
    ? `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}`
    : videoId
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`
      : '';

  return (
    <article className="min-w-0 overflow-hidden rounded-2xl border border-[#224229]/12 bg-white p-4 shadow-sm sm:p-6">
      <YouTubeEmbed playlistId={playlistId} videoId={videoId} title={title} />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          {title ? (
            <h3 className="break-words font-display text-lg font-semibold text-[#224229] sm:text-xl">
              {title}
            </h3>
          ) : null}
          {description ? (
            <p className="mt-1 break-words text-sm leading-relaxed text-[#252A24]/80 sm:text-base">
              {description}
            </p>
          ) : null}
        </div>

        {youtubeUrl ? (
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[#224229] transition-colors hover:text-[#FF6F61]"
          >
            <span>{lang === 'ta' ? 'YouTube-இல் காண்க' : 'Open on YouTube'}</span>
            <ArrowSquareOut size={16} weight="bold" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
