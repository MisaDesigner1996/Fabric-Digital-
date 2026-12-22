import { Image, LayoutGrid } from 'lucide-react';

export type WorkspaceMode = 'post' | 'feed';

interface ViewModeToggleProps {
  value: WorkspaceMode;
  onChange: (mode: WorkspaceMode) => void;
}

export function ViewModeToggle({ value, onChange }: ViewModeToggleProps) {
  return (
    <div
      role="tablist"
      aria-label="Workspace view mode"
      className="flex w-full items-center gap-1 rounded-xl border border-[#E2E2E6] bg-[#EAEAEF] p-1 sm:inline-flex sm:w-auto"
    >
      <button
        type="button"
        role="tab"
        aria-selected={value === 'post'}
        onClick={() => onChange('post')}
        className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[36px] sm:flex-initial sm:px-4 ${
          value === 'post'
            ? 'bg-white text-[#1E1E1E] shadow-sm'
            : 'text-[#666666] hover:text-[#1E1E1E]'
        }`}
      >
        <Image className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Post a Work</span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={value === 'feed'}
        onClick={() => onChange('feed')}
        className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[36px] sm:flex-initial sm:px-4 ${
          value === 'feed'
            ? 'bg-white text-[#1E1E1E] shadow-sm'
            : 'text-[#666666] hover:text-[#1E1E1E]'
        }`}
      >
        <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Instagram Feed</span>
      </button>
    </div>
  );
}
