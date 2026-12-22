import { useEffect, useState } from 'react';
import { PostConfig, REFERENCE_IMAGE_PATH } from '../types/post';
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  CTA_BUTTON_RECT,
  getSafeWebsiteUrl,
  renderInstagramPost,
} from '../utils/renderPost';

interface PostPreviewProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  config: PostConfig;
  activeView: 'design' | 'compare';
}

const ctaOverlayStyle = {
  left: `${(CTA_BUTTON_RECT.x / CANVAS_WIDTH) * 100}%`,
  top: `${(CTA_BUTTON_RECT.y / CANVAS_HEIGHT) * 100}%`,
  width: `${(CTA_BUTTON_RECT.w / CANVAS_WIDTH) * 100}%`,
  height: `${(CTA_BUTTON_RECT.h / CANVAS_HEIGHT) * 100}%`,
};

export function PostPreview({
  canvasRef,
  config,
  activeView,
}: PostPreviewProps) {
  const [isRendering, setIsRendering] = useState(true);
  const [renderError, setRenderError] = useState<string | null>(null);
  const safeUrl = getSafeWebsiteUrl(config.ctaUrl);

  useEffect(() => {
    let cancelled = false;

    async function paint() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      setIsRendering(true);
      setRenderError(null);
      try {
        await renderInstagramPost(canvas, config);
      } catch (err) {
        if (!cancelled) {
          setRenderError(
            err instanceof Error ? err.message : 'Unable to render post preview.'
          );
        }
      } finally {
        if (!cancelled) {
          setIsRendering(false);
        }
      }
    }

    paint();
    return () => {
      cancelled = true;
    };
  }, [canvasRef, config]);

  return (
    <div className="flex w-full flex-col items-center">
      {activeView === 'compare' ? (
        <div className="grid w-full max-w-[920px] grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {/* Original Reference */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs text-[#666666]">
              <span className="font-semibold text-[#1E1E1E]">Original Reference</span>
              <span>Layout Template</span>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-[#E2E2E6] bg-white p-4">
              <img
                src={REFERENCE_IMAGE_PATH}
                alt="Original Christmas Market Explorer reference layout"
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>

          {/* Recreated Fabric Instagram Post */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs text-[#666666]">
              <span className="font-semibold text-[#1E1E1E]">Fabric Digital Instagram Post</span>
              <span className="tabular-nums">1080 × 1080 px</span>
            </div>
            <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-[#E2E2E6] bg-white p-4">
              <div className="relative aspect-square w-full max-w-[480px] overflow-hidden rounded-lg shadow-sm">
                <canvas
                  ref={canvasRef}
                  aria-label="Fabric Digital Christmas Instagram post preview at 1080 by 1080 pixels"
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
              </div>
              {isRendering && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white/60 text-xs font-medium text-[#444646]">
                  Updating canvas…
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex w-full max-w-[600px] min-w-0 flex-col">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#666666]">
            <span>Instagram Post (1:1)</span>
            <span className="tabular-nums font-medium text-[#444646]">1080 × 1080 px</span>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#E2E2E6] bg-white p-2.5 shadow-sm sm:p-3">
            <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-xl">
              <canvas
                ref={canvasRef}
                aria-label="Fabric Digital Christmas Instagram post preview at 1080 by 1080 pixels"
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
            </div>
            {isRendering && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white/55 text-xs font-medium text-[#444646]">
                Rendering 1080 × 1080…
              </div>
            )}
            {renderError && (
              <div className="absolute inset-4 flex items-center justify-center rounded-lg border border-[#DE353B]/30 bg-[#FFF5F5] p-6 text-center text-sm text-[#1E1E1E]">
                {renderError}
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-xs text-[#666666]">
            <span>Raleway & Open Sans</span>
            <span aria-hidden="true">·</span>
            <span>#DE353B</span>
            <span aria-hidden="true">·</span>
            <span>Safe-Zone Layout</span>
          </div>
        </div>
      )}
    </div>
  );
}
