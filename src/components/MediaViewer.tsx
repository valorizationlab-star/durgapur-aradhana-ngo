import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Image as ImageIcon } from 'lucide-react';
import { MediaAttachment } from '../data/ngoData';

export function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (parsed.pathname.startsWith('/embed/')) return url;
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2];
        if (id) return `https://www.youtube.com/embed/${id}`;
      }
    }
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.slice(1);
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
  } catch {
    return null;
  }
  return null;
}

interface SingleMediaProps {
  item: MediaAttachment;
  altFallback: string;
  className?: string;
}

export const SingleMediaRenderer: React.FC<SingleMediaProps> = ({
  item,
  altFallback,
  className = 'h-56 w-full rounded-2xl object-cover',
}) => {
  if (item.kind === 'video') {
    const ytEmbed = getYouTubeEmbedUrl(item.url);
    if (ytEmbed) {
      return (
        <iframe
          src={ytEmbed}
          title={item.caption || altFallback}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className={`${className} border-0 bg-black`}
        />
      );
    }
    return (
      <video
        src={item.url}
        controls
        playsInline
        className={`${className} bg-black object-cover`}
      />
    );
  }

  return (
    <img
      src={item.url}
      alt={item.caption || altFallback}
      className={className}
    />
  );
};

interface MediaGalleryStripProps {
  media?: MediaAttachment[];
  title: string;
  heightClass?: string;
}

export const MediaGalleryStrip: React.FC<MediaGalleryStripProps> = ({
  media = [],
  title,
  heightClass = 'h-56',
}) => {
  const [idx, setIdx] = useState(0);
  if (!media || media.length === 0) return null;

  const safeIdx = idx < media.length ? idx : 0;
  const active = media[safeIdx];

  return (
    <div className="space-y-2">
      <div className="relative overflow-hidden rounded-2xl border border-[#E8E2D9] bg-slate-950/5">
        <SingleMediaRenderer
          item={active}
          altFallback={title}
          className={`${heightClass} w-full object-cover`}
        />
        {media.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => setIdx((safeIdx - 1 + media.length) % media.length)}
              className="absolute top-1/2 left-2.5 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-[#14213D] shadow-sm transition hover:bg-white"
              aria-label="Previous media"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIdx((safeIdx + 1) % media.length)}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-[#14213D] shadow-sm transition hover:bg-white"
              aria-label="Next media"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <span className="absolute right-2.5 bottom-2.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-bold text-white">
              {safeIdx + 1} / {media.length}
            </span>
          </>
        )}
      </div>

      {active.caption && (
        <p className="text-[11px] font-medium text-slate-500">{active.caption}</p>
      )}

      {media.length > 1 && (
        <div className="flex flex-wrap gap-1.5">
          {media.map((m, i) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold transition ${
                i === safeIdx
                  ? 'bg-[#14213D] text-white'
                  : 'bg-[#FAF8F5] text-slate-600 ring-1 ring-[#E8E2D9] hover:bg-[#EDF6FC]'
              }`}
            >
              {m.kind === 'video' ? (
                <Film className="h-3 w-3" />
              ) : (
                <ImageIcon className="h-3 w-3" />
              )}
              <span>#{i + 1}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
