import {
  ARTWORK_ASSETS,
  FABRIC_LOGO_COLOR_SVG,
  PostConfig,
} from '../types/post';

export const CANVAS_WIDTH = 1080;
export const CANVAS_HEIGHT = 1080;

// Locked exact bounds for the 1080 × 1080 Instagram post CTA button overlay
export const CTA_BUTTON_RECT = {
  x: 76,
  y: 948,
  w: 928,
  h: 84,
} as const;

export function getSafeWebsiteUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return 'https://www.fabricit.com/index.php';
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    // Fall back to Fabric Digital homepage on invalid input
  }
  return 'https://www.fabricit.com/index.php';
}

const imageCache = new Map<string, Promise<HTMLImageElement>>();

function loadImage(src: string): Promise<HTMLImageElement> {
  const existing = imageCache.get(src);
  if (existing) return existing;

  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => {
      imageCache.delete(src);
      reject(new Error(`Failed to load image: ${src}`));
    };
    img.src = src;
  });

  imageCache.set(src, promise);
  return promise;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function sampleEdgeColor(
  img: HTMLImageElement,
  sx: number,
  sy: number
): [number, number, number] {
  const probe = document.createElement('canvas');
  probe.width = 1;
  probe.height = 1;
  const pctx = probe.getContext('2d');
  if (!pctx) return [226, 224, 219];
  pctx.drawImage(img, sx, sy, 1, 1, 0, 0, 1, 1);
  const d = pctx.getImageData(0, 0, 1, 1).data;
  return [d[0], d[1], d[2]];
}

function drawSnowflake(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  alpha: number,
  rotation = 0
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
  ctx.lineWidth = Math.max(1.4, radius * 0.085);
  ctx.lineCap = 'round';

  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    const b1 = radius * 0.56;
    const b2 = radius * 0.78;
    ctx.moveTo(0, -b1);
    ctx.lineTo(-radius * 0.22, -b1 - radius * 0.16);
    ctx.moveTo(0, -b1);
    ctx.lineTo(radius * 0.22, -b1 - radius * 0.16);
    ctx.moveTo(0, -b2);
    ctx.lineTo(-radius * 0.14, -b2 - radius * 0.1);
    ctx.moveTo(0, -b2);
    ctx.lineTo(radius * 0.14, -b2 - radius * 0.1);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawAmbientSnow(
  ctx: CanvasRenderingContext2D,
  areaW: number,
  areaH: number,
  seed: number
) {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  for (let i = 0; i < 42; i++) {
    const x = rand() * areaW;
    const y = rand() * areaH * 0.85;
    const r = 2.5 + rand() * 8;
    const fadeY = Math.max(0, 1 - y / (areaH * 0.92));
    const alpha = (0.24 + rand() * 0.42) * fadeY;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.fill();
  }
}

function drawGlobeIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string,
  lineWidth: number
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(cx, cy, r * 0.48, r, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

function drawChevronRight(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string,
  lineWidth: number
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - size * 0.28, cy - size * 0.56);
  ctx.lineTo(cx + size * 0.3, cy);
  ctx.lineTo(cx - size * 0.28, cy + size * 0.56);
  ctx.stroke();
  ctx.restore();
}

function drawFeatheredArtwork(
  ctx: CanvasRenderingContext2D,
  artworkImg: HTMLImageElement,
  drawX: number,
  drawY: number,
  drawW: number,
  drawH: number,
  featherSides: boolean,
  featherBottomRatio: number
) {
  const off = document.createElement('canvas');
  off.width = Math.round(drawW);
  off.height = Math.round(drawH);
  const octx = off.getContext('2d');
  if (!octx) return;

  octx.drawImage(artworkImg, 0, 0, off.width, off.height);

  if (featherSides) {
    octx.globalCompositeOperation = 'destination-in';
    const hGrad = octx.createLinearGradient(0, 0, off.width, 0);
    hGrad.addColorStop(0, 'rgba(0,0,0,0)');
    hGrad.addColorStop(0.08, 'rgba(0,0,0,1)');
    hGrad.addColorStop(0.92, 'rgba(0,0,0,1)');
    hGrad.addColorStop(1, 'rgba(0,0,0,0)');
    octx.fillStyle = hGrad;
    octx.fillRect(0, 0, off.width, off.height);
  }

  // Seamless bottom fade into #F9F9FB surface
  octx.globalCompositeOperation = 'destination-in';
  const vGrad = octx.createLinearGradient(0, 0, 0, off.height);
  vGrad.addColorStop(0, 'rgba(0,0,0,1)');
  vGrad.addColorStop(Math.max(0.55, 1 - featherBottomRatio), 'rgba(0,0,0,1)');
  vGrad.addColorStop(1, 'rgba(0,0,0,0)');
  octx.fillStyle = vGrad;
  octx.fillRect(0, 0, off.width, off.height);

  octx.globalCompositeOperation = 'source-over';
  ctx.drawImage(off, drawX, drawY, drawW, drawH);
}

function drawPillButton(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  accentColor: string,
  initialFontSize: number
) {
  const radius = h / 2;

  ctx.save();
  ctx.shadowColor = `${accentColor}40`;
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = accentColor;
  drawRoundedRect(ctx, x, y, w, h, radius);
  ctx.fill();
  ctx.restore();

  const inset = h * 0.13;
  const circleR = (h - inset * 2) / 2;

  // Left white circle with chevron
  const leftCx = x + inset + circleR;
  const cy = y + h / 2;
  ctx.save();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(leftCx, cy, circleR, 0, Math.PI * 2);
  ctx.fill();
  drawChevronRight(ctx, leftCx, cy, circleR * 0.56, accentColor, h * 0.044);
  ctx.restore();

  // Right translucent circle with minimal globe icon
  const rightCx = x + w - inset - circleR;
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
  ctx.beginPath();
  ctx.arc(rightCx, cy, circleR, 0, Math.PI * 2);
  ctx.fill();
  drawGlobeIcon(
    ctx,
    rightCx,
    cy,
    circleR * 0.44,
    '#FFFFFF',
    Math.max(2.6, h * 0.032)
  );
  ctx.restore();

  // Auto-fit label safely between left and right circles so it never overlaps icons
  const maxLabelW = w - (inset + circleR * 2) * 2 - 44;
  ctx.save();
  let fontSize = initialFontSize;
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `600 ${fontSize}px "Raleway", system-ui, sans-serif`;
  if ('letterSpacing' in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      '0.012em';
  }
  if ('fontKerning' in ctx) {
    (ctx as CanvasRenderingContext2D & { fontKerning: string }).fontKerning =
      'normal';
  }
  while (fontSize > 22 && ctx.measureText(label).width > maxLabelW) {
    fontSize -= 0.5;
    ctx.font = `600 ${fontSize}px "Raleway", system-ui, sans-serif`;
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, cy + 1);
  ctx.restore();
}

function drawFittedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  y: number,
  maxWidth: number,
  baseFont: (size: number) => string,
  initialSize: number,
  minSize: number,
  color: string,
  letterSpacing = '0px'
) {
  ctx.save();
  let size = initialSize;
  ctx.font = baseFont(size);
  if ('letterSpacing' in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      letterSpacing;
  }
  if ('fontKerning' in ctx) {
    (ctx as CanvasRenderingContext2D & { fontKerning: string }).fontKerning =
      'normal';
  }
  while (size > minSize && ctx.measureText(text).width > maxWidth) {
    size -= 0.5;
    ctx.font = baseFont(size);
  }
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, y);
  ctx.restore();
}

function drawFabricLogo(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement,
  x: number,
  y: number,
  size: number
) {
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
  ctx.shadowColor = 'rgba(30, 30, 30, 0.08)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 4;
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size / 2, size * 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.drawImage(logoImg, x, y, size, size);
}

export async function renderInstagramPost(
  canvas: HTMLCanvasElement,
  config: PostConfig
): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts) {
    await Promise.all([
      document.fonts.load('600 26px "Raleway"'),
      document.fonts.load('700 66px "Raleway"'),
      document.fonts.load('400 24px "Open Sans"'),
      document.fonts.load('500 24px "Open Sans"'),
      document.fonts.ready,
    ]);
  }

  const [artworkImg, logoImg] = await Promise.all([
    loadImage(ARTWORK_ASSETS[config.artwork].src),
    loadImage(FABRIC_LOGO_COLOR_SVG),
  ]);

  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const topRgb = sampleEdgeColor(artworkImg, 12, 12);
  const topHex = `rgb(${topRgb[0]}, ${topRgb[1]}, ${topRgb[2]})`;
  const midRgb = sampleEdgeColor(
    artworkImg,
    12,
    Math.floor(artworkImg.height * 0.42)
  );
  const midHex = `rgb(${midRgb[0]}, ${midRgb[1]}, ${midRgb[2]})`;

  // Full-square Instagram post canvas (1080 × 1080 px)
  ctx.fillStyle = '#F9F9FB';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Seamless upper snowy backdrop
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 700);
  skyGrad.addColorStop(0, topHex);
  skyGrad.addColorStop(0.52, midHex);
  skyGrad.addColorStop(0.88, '#F5F5F7');
  skyGrad.addColorStop(1, '#F9F9FB');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 700);

  // Subtle ambient snow bokeh extending across full 1080px width
  drawAmbientSnow(ctx, CANVAS_WIDTH, 700, 42);

  // Centered ornament with generous side margins so bow never overlaps logo or handle
  const artSize = 724;
  const artX = (CANVAS_WIDTH - artSize) / 2;
  const artY = 20;

  // Seamlessly extend the top satin ribbon from y=0 straight down to the artwork top
  ctx.drawImage(
    artworkImg,
    0,
    0,
    artworkImg.width,
    14,
    artX,
    0,
    artSize,
    artY + 10
  );

  drawFeatheredArtwork(ctx, artworkImg, artX, artY, artSize, artSize, true, 0.2);

  // Seamless vertical fade below the ornament into pure #F9F9FB
  const bottomFade = ctx.createLinearGradient(0, 540, 0, 662);
  bottomFade.addColorStop(0, 'rgba(249, 249, 251, 0)');
  bottomFade.addColorStop(0.8, 'rgba(249, 249, 251, 0.96)');
  bottomFade.addColorStop(1, '#F9F9FB');
  ctx.fillStyle = bottomFade;
  ctx.fillRect(0, 540, CANVAS_WIDTH, 130);

  // Delicate crisp snowflakes placed in outer wing margins
  drawSnowflake(ctx, 118, 256, 22, 0.72, 0.15);
  drawSnowflake(ctx, 962, 224, 20, 0.66, 0.45);
  drawSnowflake(ctx, 166, 420, 15, 0.52, 0.25);
  drawSnowflake(ctx, 914, 396, 15, 0.5, 0.55);

  // Official Fabric Digital vector logo + handle safely clear of the ornament bow
  const logoSize = 108;
  const topPad = 48;
  const drawSafeHandle = (align: 'left' | 'right', x: number) => {
    if (!config.showHandle || !config.handle.trim()) return;
    ctx.save();
    ctx.fillStyle = '#2A2A2D';
    ctx.font = '700 22px "Raleway", system-ui, sans-serif';
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(config.handle.trim(), x, topPad + logoSize / 2, 240);
    ctx.restore();
  };

  if (config.logoPlacement === 'top-left') {
    drawFabricLogo(ctx, logoImg, 56, topPad, logoSize);
    drawSafeHandle('right', CANVAS_WIDTH - 60);
  } else if (config.logoPlacement === 'top-right') {
    drawFabricLogo(ctx, logoImg, CANVAS_WIDTH - 56 - logoSize, topPad, logoSize);
    drawSafeHandle('left', 60);
  } else {
    drawSafeHandle('right', CANVAS_WIDTH - 60);
  }

  // Mobile-optimized Typography Block (90px side margins, balanced vertical rhythm)
  const cx = CANVAS_WIDTH / 2;
  const textMaxW = 900;

  drawFittedText(
    ctx,
    config.kicker,
    cx,
    680,
    textMaxW,
    (s) => `600 ${s}px "Raleway", system-ui, sans-serif`,
    25,
    18,
    config.accentColor,
    '0.02em'
  );

  drawFittedText(
    ctx,
    config.headlineLine1,
    cx,
    742,
    textMaxW,
    (s) => `700 ${s}px "Raleway", system-ui, sans-serif`,
    66,
    42,
    '#1E1E1E',
    '-0.022em'
  );

  drawFittedText(
    ctx,
    config.headlineLine2,
    cx,
    810,
    textMaxW,
    (s) => `700 ${s}px "Raleway", system-ui, sans-serif`,
    66,
    42,
    '#1E1E1E',
    '-0.024em'
  );

  drawFittedText(
    ctx,
    config.subtitleLine1,
    cx,
    872,
    textMaxW,
    (s) => `500 ${s}px "Open Sans", system-ui, sans-serif`,
    23.5,
    16,
    '#4E5158',
    '0.004em'
  );

  drawFittedText(
    ctx,
    config.subtitleLine2,
    cx,
    906,
    textMaxW,
    (s) => `500 ${s}px "Open Sans", system-ui, sans-serif`,
    23.5,
    16,
    '#4E5158',
    '0.004em'
  );

  // Full-width signature Fabric pill CTA button (48px safe bottom margin)
  drawPillButton(
    ctx,
    CTA_BUTTON_RECT.x,
    CTA_BUTTON_RECT.y,
    CTA_BUTTON_RECT.w,
    CTA_BUTTON_RECT.h,
    config.ctaLabel,
    config.accentColor,
    29
  );
}

export function downloadCanvasAsPng(canvas: HTMLCanvasElement, filename: string) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png', 1.0);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
