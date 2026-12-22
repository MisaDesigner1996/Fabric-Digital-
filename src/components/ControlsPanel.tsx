import { Check, Copy, RotateCcw } from 'lucide-react';
import {
  ARTWORK_ASSETS,
  ArtworkVariant,
  FABRIC_COLORS,
  LogoPlacement,
  PostConfig,
} from '../types/post';

interface ControlsPanelProps {
  config: PostConfig;
  caption: string;
  captionCopied: boolean;
  onChange: <K extends keyof PostConfig>(key: K, value: PostConfig[K]) => void;
  onCaptionChange: (value: string) => void;
  onCopyCaption: () => void;
  onReset: () => void;
}

export function ControlsPanel({
  config,
  caption,
  captionCopied,
  onChange,
  onCaptionChange,
  onCopyCaption,
  onReset,
}: ControlsPanelProps) {
  return (
    <aside className="flex min-w-0 flex-col gap-5 rounded-2xl border border-[#E2E2E6] bg-white p-4 sm:gap-6 sm:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-[#EFEFF2] pb-4">
        <div className="min-w-0">
          <h1 className="font-display text-lg font-bold text-[#1E1E1E]">
            Post Settings
          </h1>
          <p className="mt-0.5 text-xs text-[#666666]">
            Instagram Post · 1080 × 1080 px
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#666666] transition-colors hover:bg-[#F4F4F6] hover:text-[#1E1E1E] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {/* Ornament Artwork */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-[#333335]">Ornament Scene</span>
        <div className="flex flex-col gap-2">
          {(Object.keys(ARTWORK_ASSETS) as ArtworkVariant[]).map((variant) => {
            const item = ARTWORK_ASSETS[variant];
            const active = config.artwork === variant;
            return (
              <button
                key={variant}
                type="button"
                onClick={() => onChange('artwork', variant)}
                className={`flex items-center gap-3 rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#DE353B] bg-[#FFF8F8]'
                    : 'border-[#E6E6EA] bg-white hover:border-[#C8C8CE]'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 shrink-0 rounded-md object-cover"
                />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#1E1E1E]">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-[#666666]">
                    {item.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand Color & Logo */}
      <div className="grid grid-cols-1 gap-4 border-t border-[#EFEFF2] pt-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-[#333335]">Brand Color</span>
          <div className="flex items-center gap-2">
            {FABRIC_COLORS.map((swatch) => {
              const selected = config.accentColor === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  title={`${swatch.name} (${swatch.hex})`}
                  aria-label={`${swatch.name} ${swatch.hex}`}
                  onClick={() => onChange('accentColor', swatch.hex)}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-transform cursor-pointer ${
                    selected
                      ? 'border-[#1E1E1E] scale-105'
                      : 'border-transparent hover:scale-105'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                >
                  {selected && (
                    <Check className="h-4 w-4 text-white" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-[#333335]">Logo Position</span>
          <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#F4F4F6] p-1">
            {(
              [
                { id: 'top-left', label: 'Left' },
                { id: 'top-right', label: 'Right' },
                { id: 'none', label: 'Off' },
              ] as { id: LogoPlacement; label: string }[]
            ).map((pos) => (
              <button
                key={pos.id}
                type="button"
                onClick={() => onChange('logoPlacement', pos.id)}
                className={`rounded-md px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  config.logoPlacement === pos.id
                    ? 'bg-white text-[#1E1E1E] shadow-sm'
                    : 'text-[#666666] hover:text-[#1E1E1E]'
                }`}
              >
                {pos.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Editable Copy */}
      <div className="flex flex-col gap-3 border-t border-[#EFEFF2] pt-5">
        <span className="text-xs font-semibold text-[#333335]">Post Copy</span>

        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-[#666666]">Kicker</span>
          <input
            type="text"
            value={config.kicker}
            onChange={(e) => onChange('kicker', e.target.value)}
            className="rounded-lg border border-[#E2E2E6] bg-[#FAFAFC] px-3 py-2 text-xs text-[#1E1E1E] transition-colors focus:border-[#DE353B] focus:bg-white"
          />
        </label>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-[#666666]">Headline Line 1</span>
            <input
              type="text"
              value={config.headlineLine1}
              onChange={(e) => onChange('headlineLine1', e.target.value)}
              className="rounded-lg border border-[#E2E2E6] bg-[#FAFAFC] px-3 py-2 text-xs text-[#1E1E1E] transition-colors focus:border-[#DE353B] focus:bg-white"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-[#666666]">Headline Line 2</span>
            <input
              type="text"
              value={config.headlineLine2}
              onChange={(e) => onChange('headlineLine2', e.target.value)}
              className="rounded-lg border border-[#E2E2E6] bg-[#FAFAFC] px-3 py-2 text-xs text-[#1E1E1E] transition-colors focus:border-[#DE353B] focus:bg-white"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-[#666666]">Description Line 1</span>
          <input
            type="text"
            value={config.subtitleLine1}
            onChange={(e) => onChange('subtitleLine1', e.target.value)}
            className="rounded-lg border border-[#E2E2E6] bg-[#FAFAFC] px-3 py-2 text-xs text-[#1E1E1E] transition-colors focus:border-[#DE353B] focus:bg-white"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-[#666666]">Description Line 2</span>
          <input
            type="text"
            value={config.subtitleLine2}
            onChange={(e) => onChange('subtitleLine2', e.target.value)}
            className="rounded-lg border border-[#E2E2E6] bg-[#FAFAFC] px-3 py-2 text-xs text-[#1E1E1E] transition-colors focus:border-[#DE353B] focus:bg-white"
          />
        </label>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-[#666666]">Button Text</span>
            <input
              type="text"
              value={config.ctaLabel}
              onChange={(e) => onChange('ctaLabel', e.target.value)}
              className="rounded-lg border border-[#E2E2E6] bg-[#FAFAFC] px-3 py-2 text-xs text-[#1E1E1E] transition-colors focus:border-[#DE353B] focus:bg-white"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-[#666666]">Instagram Handle</span>
            <input
              type="text"
              value={config.handle}
              onChange={(e) => onChange('handle', e.target.value)}
              className="rounded-lg border border-[#E2E2E6] bg-[#FAFAFC] px-3 py-2 text-xs text-[#1E1E1E] transition-colors focus:border-[#DE353B] focus:bg-white"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-[#666666]">Button Link URL</span>
          <input
            type="url"
            value={config.ctaUrl}
            onChange={(e) => onChange('ctaUrl', e.target.value)}
            placeholder="https://www.fabricit.com/index.php"
            className="rounded-lg border border-[#E2E2E6] bg-[#FAFAFC] px-3 py-2 text-xs text-[#1E1E1E] transition-colors focus:border-[#DE353B] focus:bg-white"
          />
        </label>
      </div>

      {/* Instagram Caption */}
      <div className="flex flex-col gap-2 border-t border-[#EFEFF2] pt-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#333335]">
            Instagram Caption
          </span>
          <button
            type="button"
            onClick={onCopyCaption}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-[#DE353B] transition-colors hover:bg-[#FFF5F5] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {captionCopied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Caption</span>
              </>
            )}
          </button>
        </div>
        <textarea
          rows={5}
          value={caption}
          onChange={(e) => onCaptionChange(e.target.value)}
          className="resize-none rounded-lg border border-[#E2E2E6] bg-[#FAFAFC] px-3 py-2 text-xs leading-relaxed text-[#333335] transition-colors focus:border-[#DE353B] focus:bg-white"
        />
      </div>
    </aside>
  );
}
