import { Download } from 'lucide-react';

interface StudioHeaderProps {
  activeView: 'design' | 'compare';
  onViewChange: (view: 'design' | 'compare') => void;
  onDownload: () => void;
  isExporting: boolean;
}

export function StudioHeader({
  activeView,
  onViewChange,
  onDownload,
  isExporting,
}: StudioHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-[#E2E2E6] bg-white/95 px-4 py-3 backdrop-blur-sm sm:gap-8 sm:px-6 sm:py-4 lg:px-10">
      {/* Zone 1: Single text element wordmark */}
      <span className="font-display text-base font-bold tracking-tight text-[#1E1E1E] whitespace-nowrap shrink-0 sm:text-lg">
        Fabric Digital
      </span>

      {/* Zone 2: Clean single-line navigation links */}
      <nav className="flex items-center gap-3 text-xs font-medium text-[#666666] sm:gap-6 sm:text-sm">
        <button
          type="button"
          onClick={() => onViewChange('design')}
          className={`whitespace-nowrap shrink-0 border-b-2 pb-0.5 transition-colors cursor-pointer ${
            activeView === 'design'
              ? 'border-[#DE353B] text-[#1E1E1E]'
              : 'border-transparent hover:text-[#1E1E1E]'
          }`}
        >
          Preview
        </button>
        <button
          type="button"
          onClick={() => onViewChange('compare')}
          className={`whitespace-nowrap shrink-0 border-b-2 pb-0.5 transition-colors cursor-pointer ${
            activeView === 'compare'
              ? 'border-[#DE353B] text-[#1E1E1E]'
              : 'border-transparent hover:text-[#1E1E1E]'
          }`}
        >
          Compare
        </button>
      </nav>

      {/* Zone 3: Single primary action */}
      <button
        type="button"
        onClick={onDownload}
        disabled={isExporting}
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#DE353B] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C62B31] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer sm:gap-2 sm:px-4 sm:text-sm"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">
          {isExporting ? 'Exporting…' : 'Download PNG'}
        </span>
        <span className="sm:hidden">{isExporting ? 'Saving…' : 'PNG'}</span>
      </button>
    </header>
  );
}
