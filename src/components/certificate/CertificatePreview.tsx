'use client';

import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useAppSelector, useAppDispatch } from '@/hooks';
import { showNotification } from '@/store/slices/notificationSlice';
import { Button } from '@/components/ui/button';
import { Download, FileImage, Loader2, CheckCircle } from 'lucide-react';

export function CertificatePreview() {
  const certificateRef = useRef<HTMLDivElement>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [lastDownload, setLastDownload] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const data = useAppSelector((state) => state.certificate.data);

  /**
   * Sanitize the cloned document so html2canvas never encounters
   * modern CSS color functions (lab, oklch, oklab, color) that
   * Tailwind CSS v4 generates but html2canvas cannot parse.
   */
  const sanitizeClonedDoc = (clonedDoc: Document) => {
    const modernColorRe = /(?:ok)?lab\([^)]*\)|oklch\([^)]*\)|color\(display-p3[^)]*\)/gi;
    const resetRe = () => { modernColorRe.lastIndex = 0; };

    // ── Step 1: Rewrite every <style> tag ──
    clonedDoc.querySelectorAll('style').forEach((styleEl) => {
      if (styleEl.textContent) {
        styleEl.textContent = styleEl.textContent.replace(modernColorRe, '#000000');
      }
      resetRe();
    });

    // ── Step 2: Patch linked stylesheets ──
    clonedDoc.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
      try {
        const sheet = (link as HTMLLinkElement).sheet;
        if (sheet) {
          for (let i = sheet.cssRules.length - 1; i >= 0; i--) {
            const rule = sheet.cssRules[i];
            if (modernColorRe.test(rule.cssText)) {
              const fixed = rule.cssText.replace(modernColorRe, '#000000');
              sheet.deleteRule(i);
              sheet.insertRule(fixed, i);
            }
            resetRe();
          }
        }
      } catch {
        (link as HTMLLinkElement).disabled = true;
      }
    });

    // ── Step 3: Handle adoptedStyleSheets (Turbopack / Next.js injects styles here) ──
    try {
      if (clonedDoc.adoptedStyleSheets && clonedDoc.adoptedStyleSheets.length > 0) {
        const cssTexts: string[] = [];
        clonedDoc.adoptedStyleSheets.forEach((sheet) => {
          try {
            Array.from(sheet.cssRules).forEach((rule) => {
              cssTexts.push(rule.cssText.replace(modernColorRe, '#000000'));
              resetRe();
            });
          } catch { /* skip unreadable sheets */ }
        });
        // Replace adopted sheets with a single sanitized <style> tag
        clonedDoc.adoptedStyleSheets = [];
        if (cssTexts.length > 0) {
          const newStyle = clonedDoc.createElement('style');
          newStyle.textContent = cssTexts.join('\n');
          clonedDoc.head.appendChild(newStyle);
        }
      }
    } catch { /* adoptedStyleSheets not supported — fine */ }

    // ── Step 4: Replace ALL SVG elements inside certificate with safe text ──
    // This completely eliminates SVGElementContainer parsing in html2canvas
    const cert = clonedDoc.querySelector('[data-certificate-preview]');
    if (cert) {
      cert.querySelectorAll('svg').forEach((svg) => {
        const span = clonedDoc.createElement('span');
        const parent = svg.parentElement;
        // Detect if this is the badge star (parent has colored background) or checkmark
        const isBadgeStar = parent?.style.backgroundColor && parent.style.backgroundColor !== 'transparent';
        if (isBadgeStar) {
          span.textContent = '★';
          span.style.cssText = 'font-size: 28px; color: #ffffff; line-height: 1;';
        } else {
          span.textContent = '✓';
          span.style.cssText = `font-size: 18px; color: ${data.color || '#2563eb'}; line-height: 1;`;
        }
        svg.replaceWith(span);
      });
    }

    // ── Step 5: Force certificate to fixed export size ──
    const certEl = cert as HTMLElement;
    if (certEl) {
      certEl.style.width = '1200px';
      certEl.style.minWidth = '1200px';
      certEl.style.maxWidth = '1200px';
      certEl.style.boxShadow = 'none';
    }

    // ── Step 6: Sanitize computed styles on every remaining element ──
    const isBad = (v: string) =>
      v && (v.includes('lab(') || v.includes('okl') || v.includes('color(display'));

    clonedDoc.querySelectorAll('*').forEach((el) => {
      if (!(el instanceof HTMLElement) && !(el instanceof SVGElement)) return;
      const cs = clonedDoc.defaultView
        ? clonedDoc.defaultView.getComputedStyle(el)
        : window.getComputedStyle(el);

      if (isBad(cs.color)) el.style.setProperty('color', '#000000', 'important');
      if (isBad(cs.backgroundColor)) el.style.setProperty('background-color', 'transparent', 'important');
      if (isBad(cs.borderColor)) el.style.setProperty('border-color', '#000000', 'important');
      if (isBad(cs.borderTopColor)) el.style.setProperty('border-top-color', '#000000', 'important');
      if (isBad(cs.borderRightColor)) el.style.setProperty('border-right-color', '#000000', 'important');
      if (isBad(cs.borderBottomColor)) el.style.setProperty('border-bottom-color', '#000000', 'important');
      if (isBad(cs.borderLeftColor)) el.style.setProperty('border-left-color', '#000000', 'important');
      if (isBad(cs.outlineColor)) el.style.setProperty('outline-color', '#000000', 'important');
      if (isBad(cs.textDecorationColor)) el.style.setProperty('text-decoration-color', '#000000', 'important');
      if (cs.boxShadow && isBad(cs.boxShadow)) el.style.setProperty('box-shadow', 'none', 'important');
      if (cs.textShadow && isBad(cs.textShadow)) el.style.setProperty('text-shadow', 'none', 'important');
      if (cs.caretColor && isBad(cs.caretColor)) el.style.setProperty('caret-color', '#000000', 'important');

      el.style.setProperty('--tw-shadow', 'none');
      el.style.setProperty('--tw-shadow-colored', 'none');
      el.style.setProperty('--tw-ring-color', 'transparent');
      el.style.setProperty('--tw-ring-shadow', 'none');
      el.style.setProperty('--tw-ring-offset-shadow', 'none');
    });
  };

  const downloadPDF = async () => {
    if (!certificateRef.current) return;
    setIsSaving(true);
    try {
      const el = certificateRef.current;
      const origW = el.style.width;
      const origMinW = el.style.minWidth;
      const origMaxW = el.style.maxWidth;
      el.style.width = '1200px';
      el.style.minWidth = '1200px';
      el.style.maxWidth = '1200px';

      const canvas = await html2canvas(el, {
        scale: 4,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#ffffff',
        foreignObjectRendering: false,
        onclone: sanitizeClonedDoc,
      });

      el.style.width = origW;
      el.style.minWidth = origMinW;
      el.style.maxWidth = origMaxW;

      const pageW = 297, pageH = 210, margin = 8;
      const usableW = pageW - margin * 2, usableH = pageH - margin * 2;
      const ratio = canvas.width / canvas.height;
      const usableRatio = usableW / usableH;
      let imgW: number, imgH: number, imgX: number, imgY: number;
      if (ratio > usableRatio) {
        imgW = usableW; imgH = usableW / ratio;
        imgX = margin; imgY = margin + (usableH - imgH) / 2;
      } else {
        imgH = usableH; imgW = usableH * ratio;
        imgX = margin + (usableW - imgW) / 2; imgY = margin;
      }

      const pdf = new jsPDF('landscape', 'mm', 'a4');
      pdf.addImage(canvas.toDataURL('image/png', 1.0), 'PNG', imgX, imgY, imgW, imgH, undefined, 'FAST');
      pdf.save(`certificate-${data.name || 'certificate'}.pdf`);
      setLastDownload('pdf');
      dispatch(showNotification({ message: '✓ PDF downloaded successfully!', type: 'success' }));
      setTimeout(() => setLastDownload(null), 3000);
    } catch (error) {
      console.error('PDF Download Error:', error);
      dispatch(showNotification({ message: '✗ Error downloading PDF.', type: 'error' }));
    } finally {
      setIsSaving(false);
    }
  };

  const downloadPNG = async () => {
    if (!certificateRef.current) return;
    setIsSaving(true);
    try {
      const el = certificateRef.current;
      const origW = el.style.width;
      const origMinW = el.style.minWidth;
      const origMaxW = el.style.maxWidth;
      el.style.width = '1200px';
      el.style.minWidth = '1200px';
      el.style.maxWidth = '1200px';

      const canvas = await html2canvas(el, {
        scale: 4,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#ffffff',
        foreignObjectRendering: false,
        onclone: sanitizeClonedDoc,
      });

      el.style.width = origW;
      el.style.minWidth = origMinW;
      el.style.maxWidth = origMaxW;

      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png', 1.0);
      link.download = `certificate-${data.name || 'certificate'}.png`;
      link.click();
      setLastDownload('png');
      dispatch(showNotification({ message: '✓ PNG downloaded successfully!', type: 'success' }));
      setTimeout(() => setLastDownload(null), 3000);
    } catch (error) {
      console.error('PNG Download Error:', error);
      dispatch(showNotification({ message: '✗ Error downloading PNG.', type: 'error' }));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-3 sm:space-y-4 w-full">
      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 sm:p-3">
        <p className="text-xs text-blue-800 font-medium">💡 Auto-updates: Your certificate updates instantly as you type!</p>
      </div>

      {/* Certificate Preview */}
      <div
        ref={certificateRef}
        data-certificate-preview
        className="relative w-full p-6 sm:p-10 lg:p-16 text-center rounded-lg overflow-hidden"
        style={{
          borderStyle: 'solid',
          borderWidth: '8px',
          borderColor: data.color || '#2563eb',
          minHeight: '380px',
          background: '#ffffff',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        }}
      >
        {/* Decorative Corner Elements */}
        <div className="absolute top-2 left-2 sm:top-4 sm:left-4 w-8 h-8 sm:w-12 sm:h-12 rounded-tl-lg" 
          style={{ borderTop: `4px solid ${data.color || '#2563eb'}`, borderLeft: `4px solid ${data.color || '#2563eb'}`, opacity: 0.3 }}></div>
        <div className="absolute top-2 right-2 sm:top-4 sm:right-4 w-8 h-8 sm:w-12 sm:h-12 rounded-tr-lg" 
          style={{ borderTop: `4px solid ${data.color || '#2563eb'}`, borderRight: `4px solid ${data.color || '#2563eb'}`, opacity: 0.3 }}></div>
        <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 w-8 h-8 sm:w-12 sm:h-12 rounded-bl-lg" 
          style={{ borderBottom: `4px solid ${data.color || '#2563eb'}`, borderLeft: `4px solid ${data.color || '#2563eb'}`, opacity: 0.3 }}></div>
        <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 w-8 h-8 sm:w-12 sm:h-12 rounded-br-lg" 
          style={{ borderBottom: `4px solid ${data.color || '#2563eb'}`, borderRight: `4px solid ${data.color || '#2563eb'}`, opacity: 0.3 }}></div>

        {/* Award Badge */}
        <div className="absolute top-4 sm:top-6 left-1/2 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center" 
          style={{ backgroundColor: data.color || '#2563eb', transform: 'translateX(-50%)', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}>
          <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="currentColor" viewBox="0 0 20 20" style={{ color: '#ffffff' }}>
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>

        <div className="flex flex-col justify-between h-full relative z-10" style={{ marginTop: '40px' }}>
          {/* Header */}
          <div style={{ marginBottom: '24px' }}>
            <div className="flex items-center justify-center gap-2" style={{ marginBottom: '8px' }}>
              <div style={{ height: '1px', width: '60px', background: 'linear-gradient(to right, transparent, #9ca3af, #9ca3af)' }}></div>
              <p className="tracking-widest uppercase font-bold" style={{ color: '#6b7280', fontSize: '12px' }}>Certificate of Achievement</p>
              <div style={{ height: '1px', width: '60px', background: 'linear-gradient(to left, transparent, #9ca3af, #9ca3af)' }}></div>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <div className="inline-block px-4 py-1 rounded-full font-semibold" 
                style={{ backgroundColor: '#eff6ff', color: data.color || '#2563eb', border: 'none', fontSize: '12px' }}>
                ★ Excellence Award ★
              </div>
            </div>

            <h1 className="font-serif font-bold italic" style={{ color: '#1f2937', fontSize: '28px', marginTop: '16px', marginBottom: '16px' }}>This Certificate is Proudly Presented to</h1>
            
            {/* Recipient Name */}
            <div className="relative inline-block">
              <p className="font-serif font-bold break-words relative z-10" 
                style={{ color: data.color || '#2563eb', fontSize: '48px', marginBottom: '12px' }}>
                {data.name || 'Recipient Name'}
              </p>
              <div className="absolute left-0 right-0" 
                style={{ bottom: '-4px', height: '4px', background: `linear-gradient(to right, transparent, ${data.color || '#2563eb'}, transparent)`, opacity: 0.2 }}></div>
            </div>
          </div>

          {/* Middle Section - Achievement */}
          <div style={{ padding: '24px 8px' }} className="relative">
            <div className="flex items-center justify-center gap-2" style={{ marginBottom: '16px' }}>
              <div style={{ height: '2px', width: '80px', background: `linear-gradient(to right, transparent, ${data.color || '#2563eb'})` }}></div>
              <svg className="w-5 h-5" style={{ color: data.color || '#2563eb' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <div style={{ height: '2px', width: '80px', background: `linear-gradient(to left, transparent, ${data.color || '#2563eb'})` }}></div>
            </div>

            <p className="italic font-serif" style={{ color: '#4b5563', fontSize: '16px', marginBottom: '12px' }}>for outstanding achievement and demonstrated excellence in</p>
            <p className="font-bold break-words font-serif" 
              style={{ color: '#111827', fontSize: '32px', textShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
              {data.event || 'Achievement or Event'}
            </p>
            
            <div className="flex items-center justify-center gap-2" style={{ marginTop: '16px' }}>
              <div style={{ height: '2px', width: '80px', background: `linear-gradient(to right, transparent, ${data.color || '#2563eb'})` }}></div>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: data.color || '#2563eb' }}></div>
              <div style={{ height: '2px', width: '80px', background: `linear-gradient(to left, transparent, ${data.color || '#2563eb'})` }}></div>
            </div>
          </div>

          {/* Footer with Signature Lines */}
          <div style={{ marginTop: '24px' }}>
            <div className="flex flex-row justify-around items-center gap-6">
              {/* Date */}
              <div className="text-center">
                <div style={{ marginBottom: '8px' }}>
                  <p className="font-bold" style={{ color: '#111827', fontSize: '16px' }}>{data.date || 'MM/DD/YYYY'}</p>
                </div>
                <div style={{ borderTop: '2px solid #9ca3af', paddingTop: '4px', paddingLeft: '32px', paddingRight: '32px' }}>
                  <p className="font-semibold uppercase" style={{ color: '#4b5563', fontSize: '12px' }}>Date</p>
                </div>
              </div>

              {/* Organization Logo or Seal */}
              {data.logo ? (
                <div className="flex flex-col items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={data.logo} alt="Organization Logo" style={{ height: '80px', objectFit: 'contain', marginBottom: '8px' }} />
                </div>
              ) : (
                <div className="rounded-full flex items-center justify-center" 
                  style={{ width: '80px', height: '80px', border: `4px solid ${data.color || '#2563eb'}` }}>
                  <div className="rounded-full flex items-center justify-center font-bold" 
                    style={{ width: '48px', height: '48px', backgroundColor: data.color || '#2563eb', color: '#ffffff', border: 'none', fontSize: '14px' }}>
                    SEAL
                  </div>
                </div>
              )}

              {/* Signature */}
              <div className="text-center">
                <div style={{ marginBottom: '8px' }}>
                  <p className="font-bold break-words" style={{ color: '#111827', fontSize: '16px', maxWidth: '200px' }}>{data.organization || 'Authority'}</p>
                </div>
                <div style={{ borderTop: '2px solid #9ca3af', paddingTop: '4px', paddingLeft: '32px', paddingRight: '32px' }}>
                  <p className="font-semibold uppercase" style={{ color: '#4b5563', fontSize: '12px' }}>Authorized By</p>
                </div>
              </div>
            </div>

            {/* Organization Name at Bottom */}
            <div className="text-center" style={{ borderTop: '1px solid #e5e7eb', paddingTop: '8px', marginTop: '16px' }}>
              <p className="font-semibold" style={{ color: '#4b5563', fontSize: '14px' }}>{data.organization || 'Organization/Institution'}</p>
            </div>

            {/* Powered by CertifyHub */}
            <div className="flex items-center justify-center gap-2" style={{ opacity: 0.6, paddingTop: '8px' }}>
              <p style={{ color: '#6b7280', fontSize: '12px' }}>Powered by</p>
              <span className="font-bold" style={{ color: '#2563eb', fontSize: '12px' }}>CertifyHub</span>
            </div>
          </div>
        </div>
      </div>

      {/* Download Options */}
      <div className="space-y-2 sm:space-y-3">
        <Button 
          onClick={downloadPDF} 
          disabled={isSaving}
          className={`w-full rounded-lg font-semibold py-2 sm:py-3 lg:py-4 text-xs sm:text-sm transition-all duration-200 ${
            lastDownload === 'pdf' 
              ? 'bg-green-600 hover:bg-green-700' 
              : 'bg-blue-600 hover:bg-blue-700'
          } text-white shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isSaving ? (
            <><Loader2 className="w-3 sm:w-4 h-3 sm:h-4 mr-2 inline animate-spin" />Generating PDF...</>
          ) : lastDownload === 'pdf' ? (
            <><CheckCircle className="w-3 sm:w-4 h-3 sm:h-4 mr-2 inline" />Downloaded as PDF</>
          ) : (
            <><Download className="w-3 sm:w-4 h-3 sm:h-4 mr-2 inline" />Download as PDF</>
          )}
        </Button>

        <Button 
          onClick={downloadPNG} 
          disabled={isSaving}
          variant="outline"
          className={`w-full rounded-lg font-semibold py-2 sm:py-3 lg:py-4 text-xs sm:text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
            lastDownload === 'png'
              ? 'bg-green-50 border-green-500 text-green-700'
              : 'border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
        >
          {isSaving ? (
            <><Loader2 className="w-3 sm:w-4 h-3 sm:h-4 mr-2 inline animate-spin" />Generating Image...</>
          ) : lastDownload === 'png' ? (
            <><CheckCircle className="w-3 sm:w-4 h-3 sm:h-4 mr-2 inline" />Downloaded as PNG</>
          ) : (
            <><FileImage className="w-3 sm:w-4 h-3 sm:h-4 mr-2 inline" />Download as PNG Image</>
          )}
        </Button>
      </div>

      {/* Format Info */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs">
        <div className="bg-blue-50 p-2 sm:p-3 rounded-lg">
          <p className="font-semibold text-blue-900 mb-1">📄 PDF</p>
          <p className="text-gray-700">Best for printing</p>
        </div>
        <div className="bg-purple-50 p-2 sm:p-3 rounded-lg">
          <p className="font-semibold text-purple-900 mb-1">🖼️ PNG</p>
          <p className="text-gray-700">Best for digital</p>
        </div>
      </div>
    </div>
  );
}
