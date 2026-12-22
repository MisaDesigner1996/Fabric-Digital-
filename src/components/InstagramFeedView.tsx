import { useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
} from 'lucide-react';
import { FABRIC_LOGO_COLOR_SVG, PostConfig } from '../types/post';
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  CTA_BUTTON_RECT,
  getSafeWebsiteUrl,
} from '../utils/renderPost';

const ctaOverlayStyle = {
  left: `${(CTA_BUTTON_RECT.x / CANVAS_WIDTH) * 100}%`,
  top: `${(CTA_BUTTON_RECT.y / CANVAS_HEIGHT) * 100}%`,
  width: `${(CTA_BUTTON_RECT.w / CANVAS_WIDTH) * 100}%`,
  height: `${(CTA_BUTTON_RECT.h / CANVAS_HEIGHT) * 100}%`,
};

interface InstagramFeedViewProps {
  imageDataUrl: string | null;
  config: PostConfig;
  caption: string;
  captionCopied: boolean;
  onCopyCaption: () => void;
  onEditPost: () => void;
}

interface GridTile {
  id: string;
  eyebrow: string;
  title: string;
  bg: string;
  text: string;
  accent: string;
}

const ARCHIVE_TILES: GridTile[] = [
  {
    id: 'mobile-apps',
    eyebrow: 'iOS · Android',
    title: 'Mobile Apps',
    bg: '#1E1E1E',
    text: '#FFFFFF',
    accent: '#DE353B',
  },
  {
    id: 'web-design',
    eyebrow: 'Responsive Web',
    title: 'Web Design',
    bg: '#DE353B',
    text: '#FFFFFF',
    accent: '#FFFFFF',
  },
  {
    id: 'ecommerce',
    eyebrow: 'Online Stores',
    title: 'E-Commerce',
    bg: '#F9F9FB',
    text: '#1E1E1E',
    accent: '#DE353B',
  },
  {
    id: 'ux-strategy',
    eyebrow: 'Brand Systems',
    title: 'UX / UI Craft',
    bg: '#2A2A2D',
    text: '#FFFFFF',
    accent: '#DE353B',
  },
  {
    id: 'global',
    eyebrow: 'Est. 2011',
    title: 'Bahrain · London',
    bg: '#F1EFF2',
    text: '#1E1E1E',
    accent: '#DE353B',
  },
];

function renderCaptionWithHashtags(caption: string) {
  const parts = caption.split(/(#[a-zA-Z0-9_]+)/g);
  return parts.map((part, idx) =>
    part.startsWith('#') ? (
      <span key={idx} className="text-[#00376B]">
        {part}
      </span>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

export function InstagramFeedView({
  imageDataUrl,
  config,
  caption,
  captionCopied,
  onCopyCaption,
  onEditPost,
}: InstagramFeedViewProps) {
  const [liked, setLiked] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleLabel = config.handle.trim() || '@fabricdigital';
  const username = handleLabel.replace(/^@/, '');
  const safeUrl = getSafeWebsiteUrl(config.ctaUrl);

  return (
    <div className="grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] xl:gap-12">
      {/* Live Instagram Mobile Feed Post */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between text-xs text-[#666666]">
          <span>Live Feed Post Preview</span>
          <span className="tabular-nums">1:1 · 1080 × 1080 px</span>
        </div>

        <article className="overflow-hidden rounded-2xl border border-[#E2E2E6] bg-white shadow-sm">
          {/* Post Header */}
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6E6EA] bg-white p-1">
                <img
                  src={FABRIC_LOGO_COLOR_SVG}
                  alt="Fabric Digital"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-[#1E1E1E]">
                  {username}
                </div>
                <div className="truncate text-[11px] text-[#666666]">
                  Manama, Bahrain · London, UK
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onEditPost}
              aria-label="Edit post in Post a Work"
              className="rounded-md p-1.5 text-[#444646] transition-colors hover:bg-[#F4F4F6] cursor-pointer"
            >
              <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* 1080 × 1080 Live Rendered Image with clickable CTA button overlay */}
          <div className="relative aspect-square w-full bg-[#F9F9FB]">
            {imageDataUrl ? (
              <>
                <img
                  src={imageDataUrl}
                  alt="Fabric Digital Christmas Instagram post preview"
                  referrerPolicy="no-referrer"
                  className="block h-full w-full"
                />
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${config.ctaLabel} — opens ${safeUrl}`}
                  title={`Open ${safeUrl}`}
                  className="absolute rounded-full transition-shadow hover:ring-4 hover:ring-white/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1E1E]"
                  style={ctaOverlayStyle}
                />
              </>
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs text-[#666666]">
                Preparing preview…
              </div>
            )}
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between px-4 pt-3 pb-2">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setLiked((prev) => !prev)}
                aria-label={liked ? 'Unlike post' : 'Like post'}
                className="transition-transform active:scale-95 cursor-pointer"
              >
                <Heart
                  className={`h-6 w-6 transition-colors ${
                    liked
                      ? 'fill-[#DE353B] text-[#DE353B]'
                      : 'text-[#1E1E1E] hover:text-[#666666]'
                  }`}
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={onCopyCaption}
                aria-label="Copy caption"
                className="text-[#1E1E1E] transition-colors hover:text-[#666666] cursor-pointer"
              >
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onCopyCaption}
                aria-label="Share caption"
                className="text-[#1E1E1E] transition-colors hover:text-[#666666] cursor-pointer"
              >
                <Send className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSaved((prev) => !prev)}
              aria-label={saved ? 'Remove bookmark' : 'Bookmark post'}
              className="transition-transform active:scale-95 cursor-pointer"
            >
              <Bookmark
                className={`h-6 w-6 transition-colors ${
                  saved
                    ? 'fill-[#1E1E1E] text-[#1E1E1E]'
                    : 'text-[#1E1E1E] hover:text-[#666666]'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Likes & Caption */}
          <div className="px-4 pb-4">
            <div className="text-xs font-semibold text-[#1E1E1E] tabular-nums">
              {liked ? 'Liked by fabricdigital and others' : 'Be the first to like this'}
            </div>
            <p className="mt-1.5 whitespace-pre-line text-[13px] leading-relaxed text-[#1E1E1E]">
              <span className="mr-1.5 font-semibold">{username}</span>
              {renderCaptionWithHashtags(caption)}
            </p>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#666666]">
              <span>Just now</span>
              <button
                type="button"
                onClick={onCopyCaption}
                className="inline-flex items-center gap-1 font-semibold text-[#DE353B] hover:underline cursor-pointer"
              >
                {captionCopied ? (
                  <>
                    <Check className="h-3 w-3" aria-hidden="true" />
                    <span>Caption copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy caption</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </article>
      </div>

      {/* Profile Grid Preview */}
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#666666]">
          <span>Profile Grid Placement</span>
          <span>Slot 01 · Latest Post</span>
        </div>

        <section className="overflow-hidden rounded-2xl border border-[#E2E2E6] bg-white p-4 sm:p-6">
          {/* Profile Header */}
          <div className="flex flex-col gap-4 border-b border-[#EFEFF2] pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#E6E6EA] bg-white p-2">
                <img
                  src={FABRIC_LOGO_COLOR_SVG}
                  alt="Fabric Digital logo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h1 className="font-display text-lg font-bold text-[#1E1E1E]">
                  {handleLabel}
                </h1>
                <p className="mt-0.5 text-xs text-[#666666]">
                  Digital & Mobile App Agency · Bahrain & London
                </p>
                <a
                  href="https://www.fabricit.com"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-xs font-semibold text-[#DE353B] hover:underline"
                >
                  fabricit.com
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={onEditPost}
              className="rounded-lg border border-[#E2E2E6] bg-[#FAFAFC] px-4 py-2 text-xs font-semibold text-[#1E1E1E] transition-colors hover:bg-[#F0F0F4] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Edit Post
            </button>
          </div>

          {/* 3-Column Feed Grid */}
          <div className="mt-6 grid grid-cols-3 gap-1.5 sm:gap-2">
            {/* Slot 1: Live Christmas Post */}
            <button
              type="button"
              onClick={onEditPost}
              title="Click to edit this Christmas post"
              className="group relative aspect-square overflow-hidden bg-[#F4F4F6] ring-2 ring-[#DE353B]/70 ring-offset-2 cursor-pointer"
            >
              {imageDataUrl ? (
                <img
                  src={imageDataUrl}
                  alt="Latest Fabric Digital Christmas post"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-[11px] text-[#666666]">
                  Loading…
                </div>
              )}
            </button>

            {/* Brand-consistent Fabric portfolio tiles */}
            {ARCHIVE_TILES.map((tile) => (
              <div
                key={tile.id}
                className="flex aspect-square min-w-0 flex-col justify-between overflow-hidden p-2.5 sm:p-4"
                style={{ backgroundColor: tile.bg, color: tile.text }}
              >
                <span
                  className="truncate text-[9px] font-semibold tracking-wide opacity-80 sm:text-[11px]"
                  style={{ color: tile.accent }}
                >
                  {tile.eyebrow}
                </span>
                <span className="font-display break-words text-[11px] font-bold leading-tight sm:text-base">
                  {tile.title}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#666666]">
            Your Christmas post updates here in real time whenever you change the
            artwork, brand color, logo position, or copy in Post a Work.
          </p>
        </section>
      </div>
    </div>
  );
}
