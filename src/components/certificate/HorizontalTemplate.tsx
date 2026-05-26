import type { CSSProperties } from 'react';
import type { CertificateData } from '@/types/certificate';
import { getCaptureDimensions } from '@/utils/certificateExport';
import { getCertificateStyleVars } from '@/utils/certificateTypography';
import {
  AwardBadge,
  CertificateLayout,
  CertificatePart,
  certText,
  DividerRow,
  FlexCol,
  FlexRow,
  FooterColumn,
  SealOrLogo,
  TitleBand,
} from '@/components/certificate/shared';

interface Props {
  data: CertificateData;
}

const shell: CSSProperties = {
  position: 'relative',
  width: '100%',
  height: '100%',
  boxSizing: 'border-box',
  overflow: 'hidden',
  background: '#ffffff',
};

const footerRow: CSSProperties = {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  gap: 'calc(var(--cert-pad-x, 12px) * 0.75)',
  flexWrap: 'nowrap',
};

export function HorizontalTemplate({ data }: Props) {
  const color = data.color || '#2563eb';
  const { width, height, isVertical } = getCaptureDimensions(data.template);
  const scaleVars = getCertificateStyleVars(data, width, height, isVertical);

  return (
    <div
      style={{
        ...shell,
        ...scaleVars,
        padding: 'var(--cert-pad-y) var(--cert-pad-x) calc(var(--cert-pad-y) * 0.85)',
        border: `8px solid ${color}`,
        borderRadius: '4px',
      }}
    >
      <div style={{ position: 'absolute', top: '12px', left: '12px', width: '40px', height: '40px', borderTopLeftRadius: '8px', borderTop: `4px solid ${color}`, borderLeft: `4px solid ${color}`, opacity: 0.3 }} />
      <div style={{ position: 'absolute', top: '12px', right: '12px', width: '40px', height: '40px', borderTopRightRadius: '8px', borderTop: `4px solid ${color}`, borderRight: `4px solid ${color}`, opacity: 0.3 }} />
      <div style={{ position: 'absolute', bottom: '12px', left: '12px', width: '40px', height: '40px', borderBottomLeftRadius: '8px', borderBottom: `4px solid ${color}`, borderLeft: `4px solid ${color}`, opacity: 0.3 }} />
      <div style={{ position: 'absolute', bottom: '12px', right: '12px', width: '40px', height: '40px', borderBottomRightRadius: '8px', borderBottom: `4px solid ${color}`, borderRight: `4px solid ${color}`, opacity: 0.3 }} />

      <CertificateLayout>
        <CertificatePart gap="var(--cert-gap-header)">
          <AwardBadge color={color} />
          <TitleBand label="Certificate of Achievement" />
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.35em 1.2em',
              borderRadius: '9999px',
              fontWeight: 600,
              backgroundColor: '#eff6ff',
              color,
              fontSize: 'var(--cert-pill-size)',
              lineHeight: 1.35,
              maxWidth: '90%',
              overflowWrap: 'break-word',
              textAlign: 'center',
            }}
          >
            ★ Excellence Award ★
          </span>
        </CertificatePart>

        <CertificatePart gap="var(--cert-gap-recipient)">
          <h1
            style={{
              ...certText,
              fontFamily: 'serif',
              fontWeight: 700,
              fontStyle: 'italic',
              color: '#1f2937',
              fontSize: 'var(--cert-heading-size)',
              lineHeight: 1.35,
              padding: '0 0.5em',
            }}
          >
            {data.heading || 'This Certificate is Proudly Presented to'}
          </h1>
          <FlexCol gap="var(--cert-gap-inner)">
            <p
              style={{
                ...certText,
                fontFamily: 'serif',
                fontWeight: 700,
                color,
                fontSize: 'var(--cert-name-size)',
                lineHeight: 1.15,
                padding: '0 0.6em',
              }}
            >
              {data.name || 'Recipient Name'}
            </p>
            <div
              style={{
                height: '3px',
                width: '70%',
                maxWidth: '480px',
                background: `linear-gradient(to right, transparent, ${color}, transparent)`,
                opacity: 0.2,
                flexShrink: 0,
              }}
            />
          </FlexCol>
        </CertificatePart>

        <CertificatePart gap="var(--cert-gap-achievement)">
          <DividerRow color={color} symbol="check" />
          <p
            style={{
              ...certText,
              fontWeight: 700,
              fontFamily: 'serif',
              color: '#4b5563',
              fontSize: 'var(--cert-desc-size)',
              maxWidth: '92%',
              padding: '0 0.5em',
            }}
          >
            {data.description || 'for outstanding achievement and demonstrated excellence in'}
          </p>
          <p
            style={{
              ...certText,
              fontWeight: 700,
              fontFamily: 'serif',
              color: '#111827',
              fontSize: 'var(--cert-event-size)',
              lineHeight: 1.25,
              maxWidth: '92%',
              padding: '0 0.5em',
            }}
          >
            {data.event || 'Achievement or Event'}
          </p>
          <DividerRow color={color} symbol="dot" />
        </CertificatePart>

        <CertificatePart gap="var(--cert-gap-footer)">
          <div style={footerRow}>
            <FooterColumn value={data.date || 'MM/DD/YYYY'} label="Date" />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: '0 0 auto',
                flexShrink: 0,
                padding: '0 calc(var(--cert-pad-x) * 0.4)',
              }}
            >
              <SealOrLogo color={color} logo={data.logo} />
            </div>
            <FooterColumn value={data.organization || 'Authority'} label="Authorized By" maxWidth={180} />
          </div>
          <div style={{ width: '100%', borderTop: '1px solid #e5e7eb', paddingTop: '0.5em' }}>
            <p
              style={{
                ...certText,
                fontWeight: 600,
                color: '#4b5563',
                fontSize: 'var(--cert-org-size)',
                padding: '0 0.5em',
              }}
            >
              {data.organization || 'Organization/Institution'}
            </p>
          </div>
          <FlexRow gap={6} style={{ opacity: 0.6, flexWrap: 'wrap' }}>
            <span style={{ color: '#6b7280', fontSize: 'var(--cert-label-size)', lineHeight: 1.3 }}>Powered by</span>
            <span style={{ fontWeight: 700, color: '#2563eb', fontSize: 'var(--cert-label-size)', lineHeight: 1.3 }}>CertifyHub</span>
          </FlexRow>
        </CertificatePart>
      </CertificateLayout>
    </div>
  );
}
