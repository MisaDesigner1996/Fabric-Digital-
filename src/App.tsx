import { useEffect, useRef, useState } from 'react';
import { ControlsPanel } from './components/ControlsPanel';
import { InstagramFeedView } from './components/InstagramFeedView';
import { PostPreview } from './components/PostPreview';
import { StudioHeader } from './components/StudioHeader';
import { ViewModeToggle, WorkspaceMode } from './components/ViewModeToggle';
import {
  DEFAULT_INSTAGRAM_CAPTION,
  DEFAULT_POST_CONFIG,
  PostConfig,
} from './types/post';
import { downloadCanvasAsPng, renderInstagramPost } from './utils/renderPost';

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [config, setConfig] = useState<PostConfig>(DEFAULT_POST_CONFIG);
  const [caption, setCaption] = useState<string>(DEFAULT_INSTAGRAM_CAPTION);
  const [activeView, setActiveView] = useState<'design' | 'compare'>('design');
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>('post');
  const [feedImageUrl, setFeedImageUrl] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [captionCopied, setCaptionCopied] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function syncFeedImage() {
      const offscreen = document.createElement('canvas');
      try {
        await renderInstagramPost(offscreen, config);
        if (!cancelled) {
          setFeedImageUrl(offscreen.toDataURL('image/png', 1.0));
        }
      } catch {
        // Keep last rendered preview if an intermediate update fails
      }
    }
    syncFeedImage();
    return () => {
      cancelled = true;
    };
  }, [config]);

  const handleConfigChange = <K extends keyof PostConfig>(
    key: K,
    value: PostConfig[K]
  ) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setConfig(DEFAULT_POST_CONFIG);
    setCaption(DEFAULT_INSTAGRAM_CAPTION);
  };

  const handleDownload = async () => {
    setIsExporting(true);
    setDownloadNotice(null);
    try {
      const exportCanvas = document.createElement('canvas');
      await renderInstagramPost(exportCanvas, config);
      downloadCanvasAsPng(exportCanvas, 'fabric-digital-christmas-1080x1080.png');
      setDownloadNotice('Downloaded 1080 × 1080 PNG');
      window.setTimeout(() => setDownloadNotice(null), 2600);
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(caption);
      setCaptionCopied(true);
      window.setTimeout(() => setCaptionCopied(false), 2000);
    } catch {
      setCaptionCopied(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F4F6] text-[#1E1E1E]">
      <StudioHeader
        activeView={activeView}
        onViewChange={setActiveView}
        onDownload={handleDownload}
        isExporting={isExporting}
      />

      <main className="mx-auto w-full max-w-[1440px] flex-1 overflow-x-clip px-4 py-5 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
        {activeView === 'compare' ? (
          <div className="flex flex-col gap-6 sm:gap-8">
            <PostPreview
              canvasRef={canvasRef}
              config={config}
              activeView={activeView}
            />
          </div>
        ) : (
          <div className="flex flex-col gap-6 sm:gap-8">
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <ViewModeToggle
                value={workspaceMode}
                onChange={setWorkspaceMode}
              />
              <span className="text-xs text-[#666666]">
                {workspaceMode === 'post'
                  ? 'Customize your 1080 × 1080 Instagram post'
                  : 'Preview your post live inside @fabricdigital’s feed'}
              </span>
            </div>

            {workspaceMode === 'feed' ? (
              <InstagramFeedView
                imageDataUrl={feedImageUrl}
                config={config}
                caption={caption}
                captionCopied={captionCopied}
                onCopyCaption={handleCopyCaption}
                onEditPost={() => setWorkspaceMode('post')}
              />
            ) : (
              <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_390px] xl:gap-12">
                <section className="flex min-w-0 flex-col items-center justify-center">
                  <PostPreview
                    canvasRef={canvasRef}
                    config={config}
                    activeView={activeView}
                  />
                </section>

                <ControlsPanel
                  config={config}
                  caption={caption}
                  captionCopied={captionCopied}
                  onChange={handleConfigChange}
                  onCaptionChange={setCaption}
                  onCopyCaption={handleCopyCaption}
                  onReset={handleReset}
                />
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-[#E2E2E6] bg-white px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-xs text-[#666666] sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
          <span>Fabric Digital Agency · Bahrain & London</span>
          <a
            href="https://www.fabricit.com"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[#1E1E1E] underline-offset-4 hover:underline"
          >
            fabricit.com
          </a>
        </div>
      </footer>

      {downloadNotice && (
        <div
          role="status"
          className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 rounded-lg bg-[#1E1E1E] px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-white shadow-lg"
        >
          {downloadNotice}
        </div>
      )}
    </div>
  );
}
