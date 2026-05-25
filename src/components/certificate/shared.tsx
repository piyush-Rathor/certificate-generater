import type { CSSProperties, ReactNode } from 'react';

export const flexRowCenter: CSSProperties = {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
};

export const flexColCenter: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
};

/** 4 vertical bands with space-between between each part */
export const certificateMainCol: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  height: '100%',
  boxSizing: 'border-box',
  position: 'relative',
  zIndex: 10,
};

export const certificatePart: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  flexShrink: 0,
  flexGrow: 0,
  paddingLeft: '12px',
  paddingRight: '12px',
  boxSizing: 'border-box',
};

/** Prevents text/logo overlap on long content (export + scaled mobile preview) */
export const certText: CSSProperties = {
  margin: 0,
  textAlign: 'center',
  overflowWrap: 'break-word',
  wordBreak: 'break-word',
  maxWidth: '100%',
  lineHeight: 1.35,
};

export const certBlock: CSSProperties = {
  width: '100%',
  maxWidth: '100%',
  boxSizing: 'border-box',
};

export function CertificateLayout({ children }: { children: ReactNode }) {
  return <div style={certificateMainCol}>{children}</div>;
}

export function CertificatePart({
  children,
  gap = 'var(--cert-gap-inner, 12px)',
  style,
}: {
  children: ReactNode;
  gap?: number | string;
  style?: CSSProperties;
}) {
  const gapValue = typeof gap === 'number' ? `${gap}px` : gap;
  return (
    <div style={{ ...certificatePart, gap: gapValue, ...style }}>
      {children}
    </div>
  );
}

export function FlexRow({
  children,
  gap = 8,
  style,
}: {
  children: ReactNode;
  gap?: number;
  style?: CSSProperties;
}) {
  return (
    <div style={{ ...flexRowCenter, gap: `${gap}px`, width: '100%', ...style }}>
      {children}
    </div>
  );
}

export function FlexCol({
  children,
  gap = 'var(--cert-gap-inner, 12px)',
  style,
  grow,
}: {
  children: ReactNode;
  gap?: number | string;
  style?: CSSProperties;
  grow?: boolean;
}) {
  const gapValue = typeof gap === 'number' ? `${gap}px` : gap;
  return (
    <div
      style={{
        ...flexColCenter,
        gap: gapValue,
        width: '100%',
        ...(grow ? { flex: '1 1 auto', minHeight: 0 } : {}),
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function DividerRow({
  color,
  symbol,
  lineWidth,
}: {
  color: string;
  symbol: 'check' | 'dot';
  lineWidth?: number;
}) {
  const maxLine = lineWidth ? `${lineWidth}px` : 'var(--cert-divider-line, 80px)';
  const line: CSSProperties = {
    flex: '1 1 32px',
    maxWidth: maxLine,
    minWidth: '24px',
    height: '2px',
  };

  return (
    <FlexRow gap={10} style={{ ...certBlock, maxWidth: '92%', padding: '0 4px' }}>
      <div style={{ ...line, background: `linear-gradient(to right, transparent, ${color})` }} />
      {symbol === 'check' ? (
        <span
          style={{
            flexShrink: 0,
            fontSize: 'calc(var(--cert-desc-size, 16px) * 1.2)',
            lineHeight: 1,
            color,
          }}
        >
          ✓
        </span>
      ) : (
        <span
          style={{
            flexShrink: 0,
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: color,
          }}
        />
      )}
      <div style={{ ...line, background: `linear-gradient(to left, transparent, ${color})` }} />
    </FlexRow>
  );
}

export function TitleBand({
  label,
  lineWidth = 60,
  lineColor = '#9ca3af',
  accentColor,
}: {
  label: string;
  lineWidth?: number;
  lineColor?: string;
  accentColor?: string;
}) {
  const left = accentColor
    ? `linear-gradient(to right, transparent, ${accentColor})`
    : `linear-gradient(to right, transparent, ${lineColor})`;
  const right = accentColor
    ? `linear-gradient(to left, transparent, ${accentColor})`
    : `linear-gradient(to left, transparent, ${lineColor})`;

  return (
    <FlexRow gap={10} style={{ ...certBlock, maxWidth: '100%' }}>
      <div
        style={{
          flex: '1 1 24px',
          maxWidth: `${lineWidth}px`,
          minWidth: '20px',
          height: '1px',
          background: left,
        }}
      />
      <span
        style={{
          flex: '0 1 auto',
          color: '#6b7280',
          fontSize: 'var(--cert-label-size, 11px)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          fontWeight: 700,
          lineHeight: 1.3,
          textAlign: 'center',
          overflowWrap: 'break-word',
          wordBreak: 'break-word',
          maxWidth: '72%',
        }}
      >
        {label}
      </span>
      <div
        style={{
          flex: '1 1 24px',
          maxWidth: `${lineWidth}px`,
          minWidth: '20px',
          height: '1px',
          background: right,
        }}
      />
    </FlexRow>
  );
}

export function AwardBadge({ color, size }: { color: string; size?: number }) {
  const dim = size ? `${size}px` : 'var(--cert-badge-size, 56px)';
  return (
    <div
      style={{
        ...flexRowCenter,
        width: dim,
        height: dim,
        borderRadius: '50%',
        backgroundColor: color,
        color: '#ffffff',
        fontSize: size ? `${Math.round(size * 0.5)}px` : 'calc(var(--cert-badge-size, 56px) * 0.5)',
        lineHeight: 1,
        flexShrink: 0,
        boxShadow: '0 8px 20px -4px rgba(0,0,0,0.12)',
      }}
    >
      ★
    </div>
  );
}

export function SealOrLogo({
  color,
  logo,
  size,
}: {
  color: string;
  logo?: string;
  size?: number;
}) {
  const dim = size ? `${size}px` : 'var(--cert-seal-size, 64px)';
  const dimNum = size ?? 64;

  if (logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logo}
        alt="Logo"
        style={{
          height: dim,
          width: 'auto',
          maxWidth: size ? `${size * 1.75}px` : 'calc(var(--cert-seal-size, 64px) * 1.75)',
          objectFit: 'contain',
          display: 'block',
          flexShrink: 0,
        }}
      />
    );
  }

  const inner = dimNum - 12;
  return (
    <div
      style={{
        ...flexRowCenter,
        width: dim,
        height: dim,
        borderRadius: '50%',
        border: `3px solid ${color}`,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          ...flexRowCenter,
          width: `${inner}px`,
          height: `${inner}px`,
          borderRadius: '50%',
          backgroundColor: color,
          color: '#fff',
          fontSize: '11px',
          fontWeight: 700,
        }}
      >
        SEAL
      </div>
    </div>
  );
}

export function FooterColumn({
  value,
  label,
  maxWidth,
}: {
  value: string;
  label: string;
  maxWidth?: number;
}) {
  return (
    <div
      style={{
        ...flexColCenter,
        flex: '1 1 0',
        minWidth: 0,
        gap: '6px',
      }}
    >
      <p
        style={{
          ...certText,
          fontWeight: 700,
          color: '#111827',
          fontSize: 'var(--cert-footer-size, 14px)',
          maxWidth: maxWidth ? `${maxWidth}px` : '100%',
        }}
      >
        {value}
      </p>
      <div
        style={{
          borderTop: '2px solid #9ca3af',
          paddingTop: '4px',
          paddingLeft: '20px',
          paddingRight: '20px',
          width: '100%',
          maxWidth: '200px',
        }}
      >
        <p
          style={{
            fontWeight: 600,
            textTransform: 'uppercase',
            color: '#4b5563',
            fontSize: 'var(--cert-label-size, 10px)',
            margin: 0,
            textAlign: 'center',
          }}
        >
          {label}
        </p>
      </div>
    </div>
  );
}
