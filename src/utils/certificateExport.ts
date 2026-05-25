import { toCanvas, toPng } from 'html-to-image';
import jsPDF from 'jspdf';

export function getCaptureDimensions(template: 'horizontal' | 'vertical') {
  const isVertical = template === 'vertical';
  const width = isVertical ? 1000 : 1400;
  const height = Math.round(isVertical ? width * 1.414 : width / 1.414);
  return { width, height, isVertical };
}

/** Briefly move capture node into viewport so rasterizers can paint it */
function prepareForCapture(container: HTMLElement): () => void {
  const style = container.style;
  const snapshot = {
    position: style.position,
    left: style.left,
    top: style.top,
    opacity: style.opacity,
    visibility: style.visibility,
    zIndex: style.zIndex,
    pointerEvents: style.pointerEvents,
  };

  style.position = 'fixed';
  style.left = '0';
  style.top = '0';
  style.opacity = '0.01';
  style.visibility = 'visible';
  style.zIndex = '2147483647';
  style.pointerEvents = 'none';

  return () => {
    style.position = snapshot.position;
    style.left = snapshot.left;
    style.top = snapshot.top;
    style.opacity = snapshot.opacity;
    style.visibility = snapshot.visibility;
    style.zIndex = snapshot.zIndex;
    style.pointerEvents = snapshot.pointerEvents;
  };
}

function dataUrlToCanvas(dataUrl: string, width: number, height: number): Promise<HTMLCanvasElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas 2d context unavailable'));
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas);
    };
    img.onerror = () => reject(new Error('Failed to load export image'));
    img.src = dataUrl;
  });
}

function isCanvasEmpty(canvas: HTMLCanvasElement): boolean {
  const ctx = canvas.getContext('2d');
  if (!ctx || canvas.width === 0 || canvas.height === 0) return true;

  const sample = ctx.getImageData(
    0,
    0,
    Math.min(32, canvas.width),
    Math.min(32, canvas.height)
  ).data;

  let nonWhite = 0;
  for (let i = 0; i < sample.length; i += 4) {
    const r = sample[i];
    const g = sample[i + 1];
    const b = sample[i + 2];
    const a = sample[i + 3];
    if (a > 0 && (r < 250 || g < 250 || b < 250)) {
      nonWhite++;
      if (nonWhite > 4) return false;
    }
  }
  return true;
}

const captureOptions = (width: number, height: number) => ({
  width,
  height,
  pixelRatio: 2,
  backgroundColor: '#ffffff',
  cacheBust: true,
  style: {
    width: `${width}px`,
    height: `${height}px`,
    margin: '0',
    transform: 'none',
  },
});

/**
 * Rasterize certificate DOM using html-to-image (SVG foreignObject — not html2canvas).
 */
export async function captureCertificate(
  container: HTMLElement,
  width: number,
  height: number
): Promise<HTMLCanvasElement> {
  const target = (container.firstElementChild as HTMLElement | null) ?? container;

  await document.fonts.ready;
  const restore = prepareForCapture(container);

  try {
    let canvas = await toCanvas(target, captureOptions(width, height));

    if (isCanvasEmpty(canvas)) {
      const dataUrl = await toPng(target, captureOptions(width, height));
      canvas = await dataUrlToCanvas(dataUrl, width, height);
    }

    if (isCanvasEmpty(canvas)) {
      throw new Error('Export produced a blank image');
    }

    return canvas;
  } finally {
    restore();
  }
}

export function canvasToPdf(
  canvas: HTMLCanvasElement,
  isVertical: boolean,
  fileName: string
): void {
  const orientation = isVertical ? 'portrait' : 'landscape';
  const pageW = isVertical ? 210 : 297;
  const pageH = isVertical ? 297 : 210;
  const margin = 8;
  const usableW = pageW - margin * 2;
  const usableH = pageH - margin * 2;
  const ratio = canvas.width / canvas.height;
  const usableRatio = usableW / usableH;

  let imgW: number;
  let imgH: number;
  let imgX: number;
  let imgY: number;

  if (ratio > usableRatio) {
    imgW = usableW;
    imgH = usableW / ratio;
    imgX = margin;
    imgY = margin + (usableH - imgH) / 2;
  } else {
    imgH = usableH;
    imgW = usableH * ratio;
    imgX = margin + (usableW - imgW) / 2;
    imgY = margin;
  }

  const pdf = new jsPDF(orientation, 'mm', 'a4');
  pdf.addImage(
    canvas.toDataURL('image/png', 1.0),
    'PNG',
    imgX,
    imgY,
    imgW,
    imgH,
    undefined,
    'FAST'
  );
  pdf.save(fileName);
}

export function canvasToPngDownload(canvas: HTMLCanvasElement, fileName: string): void {
  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png', 1.0);
  link.download = fileName;
  link.click();
}
