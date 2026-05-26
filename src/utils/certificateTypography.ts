import type { CSSProperties } from 'react';
import type { CertificateData } from '@/types/certificate';

function lengthScale(charCount: number, softLimit: number, minScale = 0.88): number {
  if (charCount <= softLimit) return 1;
  const over = charCount - softLimit;
  if (over <= 12) return 0.97;
  if (over <= 24) return 0.94;
  if (over <= 36) return 0.9;
  if (over <= 50) return 0.88;
  return minScale;
}

function px(value: number, minPx?: number): string {
  const v = minPx !== undefined ? Math.max(minPx, value) : value;
  return `${Math.round(v * 10) / 10}px`;
}

export function getCertificateStyleVars(
  data: CertificateData,
  width: number,
  height: number,
  isVertical: boolean
): CSSProperties {
  const u = width / 100;
  const h = height / 100;

  const name = data.name || 'Recipient Name';
  const event = data.event || 'Achievement or Event';
  const desc =
    data.description ||
    'for outstanding achievement and demonstrated excellence in';
  const heading = data.heading || 'This Certificate is Proudly Presented to';
  const org = data.organization || 'Organization/Institution';

  const nameBase = isVertical ? u * 5.2 : u * 4.35;
  const eventBase = isVertical ? u * 3.15 : u * 2.85;
  const descBase = isVertical ? u * 1.9 : u * 1.58;
  const headingBase = isVertical ? u * 2.85 : u * 2.4;
  const footerBase = isVertical ? u * 1.7 : u * 1.48;
  const orgBase = isVertical ? u * 1.58 : u * 1.32;
  const labelBase = isVertical ? u * 1.35 : u * 1.2;

  const nameSize = nameBase * lengthScale(name.length, 28);
  const eventSize = eventBase * lengthScale(event.length, 34);
  const descSize = descBase * lengthScale(desc.length, 72, 0.9);
  const headingSize = headingBase * lengthScale(heading.length, 52);
  const footerSize = footerBase * lengthScale(org.length, 38);
  const orgSize = orgBase * lengthScale(org.length, 38);

  return {
    containerType: 'size',
    ['--cert-name-size' as string]: px(nameSize, isVertical ? 38 : 48),
    ['--cert-event-size' as string]: px(eventSize, isVertical ? 24 : 30),
    ['--cert-desc-size' as string]: px(descSize, isVertical ? 15 : 17),
    ['--cert-heading-size' as string]: px(headingSize, isVertical ? 21 : 26),
    ['--cert-footer-size' as string]: px(footerSize, isVertical ? 13 : 15),
    ['--cert-org-size' as string]: px(orgSize, isVertical ? 13 : 15),
    ['--cert-label-size' as string]: px(labelBase, 12),
    ['--cert-pill-size' as string]: px(labelBase * 1.08, 12),
    ['--cert-badge-size' as string]: px(isVertical ? u * 7.8 : u * 6.2),
    ['--cert-seal-size' as string]: px(isVertical ? u * 8.5 : u * 7.2),
    ['--cert-gap-header' as string]: px(h * 2.1),
    ['--cert-gap-recipient' as string]: px(h * 1.65),
    ['--cert-gap-achievement' as string]: px(h * 1.45),
    ['--cert-gap-footer' as string]: px(h * 1.25),
    ['--cert-gap-inner' as string]: px(h * 1.25),
    ['--cert-pad-x' as string]: px(u * 3),
    ['--cert-pad-y' as string]: px(h * 2.5),
    ['--cert-divider-line' as string]: px(u * 7.5),
  };
}
