'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useAppSelector, useAppDispatch } from '@/hooks';
import { showNotification } from '@/store/slices/notificationSlice';
import { Button } from '@/components/ui/button';
import { Download, FileImage, Loader2, CheckCircle } from 'lucide-react';
import { HorizontalTemplate } from '@/components/certificate/HorizontalTemplate';
import { VerticalTemplate } from '@/components/certificate/VerticalTemplate';
import {
  captureCertificate,
  canvasToPdf,
  canvasToPngDownload,
  getCaptureDimensions,
} from '@/utils/certificateExport';

export function CertificatePreview() {
  const certificateRef = useRef<HTMLDivElement>(null);
  const previewWrapperRef = useRef<HTMLDivElement>(null);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [loadingPng, setLoadingPng] = useState(false);
  const [lastDownload, setLastDownload] = useState<'pdf' | 'png' | null>(null);
  const [previewScale, setPreviewScale] = useState(1);
  const dispatch = useAppDispatch();
  const data = useAppSelector((state) => state.certificate.data);

  const { width: captureWidth, height: captureHeight, isVertical } = getCaptureDimensions(
    data.template
  );
  const aspectRatio = isVertical ? 1 / 1.414 : 1.414 / 1;

  const updateScale = useCallback(() => {
    const wrapper = previewWrapperRef.current;
    if (!wrapper) return;
    const containerWidth = wrapper.clientWidth;
    setPreviewScale(containerWidth / captureWidth);
  }, [captureWidth]);

  useEffect(() => {
    updateScale();
    const wrapper = previewWrapperRef.current;
    if (!wrapper) return;
    const observer = new ResizeObserver(() => updateScale());
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [updateScale]);

  const runExport = async (format: 'pdf' | 'png') => {
    const el = certificateRef.current;
    if (!el) return;

    const setLoading = format === 'pdf' ? setLoadingPdf : setLoadingPng;
    if (format === 'pdf' ? loadingPdf : loadingPng) return;

    setLoading(true);
    const baseName = `certificate-${data.name || 'certificate'}`;

    try {
      const canvas = await captureCertificate(el, captureWidth, captureHeight);

      if (format === 'pdf') {
        canvasToPdf(canvas, isVertical, `${baseName}.pdf`);
        setLastDownload('pdf');
        dispatch(showNotification({ message: '✓ PDF downloaded successfully!', type: 'success' }));
      } else {
        canvasToPngDownload(canvas, `${baseName}.png`);
        setLastDownload('png');
        dispatch(showNotification({ message: '✓ PNG downloaded successfully!', type: 'success' }));
      }
      setTimeout(() => setLastDownload(null), 3000);
    } catch (error) {
      console.error(`${format.toUpperCase()} export error:`, error);
      dispatch(showNotification({
        message: `✗ Error downloading ${format.toUpperCase()}. Please try again.`,
        type: 'error',
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3 sm:space-y-4 w-full">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 sm:p-3">
        <p className="text-xs text-blue-800 font-medium">💡 Auto-updates: Your certificate updates instantly as you type!</p>
      </div>

      <div
        ref={previewWrapperRef}
        className="w-full min-w-0 rounded-lg overflow-hidden"
        style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
      >
        <div
          className="relative w-full min-w-0"
          style={{ paddingBottom: `${(1 / aspectRatio) * 100}%` }}
        >
          <div
            className="absolute top-0 left-0 origin-top-left"
            style={{
              width: `${captureWidth}px`,
              height: `${captureHeight}px`,
              transform: `scale(${previewScale})`,
            }}
          >
            {data.template === 'vertical' ? (
              <VerticalTemplate data={data} />
            ) : (
              <HorizontalTemplate data={data} />
            )}
          </div>
        </div>
      </div>

      {/* Dedicated export DOM (html-to-image target) */}
      <div
        ref={certificateRef}
        data-certificate-export
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-12000px',
          top: 0,
          width: `${captureWidth}px`,
          height: `${captureHeight}px`,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        {data.template === 'vertical' ? (
          <VerticalTemplate data={data} />
        ) : (
          <HorizontalTemplate data={data} />
        )}
      </div>

      <div className="space-y-2 sm:space-y-3">
        <Button
          onClick={() => runExport('pdf')}
          disabled={loadingPdf}
          className={`w-full rounded-lg font-semibold py-2 sm:py-3 lg:py-4 text-xs sm:text-sm transition-all duration-200 ${
            lastDownload === 'pdf'
              ? 'bg-green-600 hover:bg-green-700'
              : 'bg-blue-600 hover:bg-blue-700'
          } text-white shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {loadingPdf ? (
            <><Loader2 className="w-3 sm:w-4 h-3 sm:h-4 mr-2 inline animate-spin" />Generating PDF...</>
          ) : lastDownload === 'pdf' ? (
            <><CheckCircle className="w-3 sm:w-4 h-3 sm:h-4 mr-2 inline" />Downloaded as PDF</>
          ) : (
            <><Download className="w-3 sm:w-4 h-3 sm:h-4 mr-2 inline" />Download as PDF</>
          )}
        </Button>

        <Button
          onClick={() => runExport('png')}
          disabled={loadingPng}
          variant="outline"
          className={`w-full rounded-lg font-semibold py-2 sm:py-3 lg:py-4 text-xs sm:text-sm border-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
            lastDownload === 'png'
              ? 'bg-green-50 border-green-500 text-green-700 hover:bg-green-100 hover:border-green-600 hover:text-green-800'
              : 'bg-white border-gray-300 text-gray-800 hover:!bg-purple-50 hover:!border-purple-500 hover:!text-purple-900 hover:shadow-md'
          }`}
        >
          {loadingPng ? (
            <><Loader2 className="w-3 sm:w-4 h-3 sm:h-4 mr-2 inline animate-spin" />Generating Image...</>
          ) : lastDownload === 'png' ? (
            <><CheckCircle className="w-3 sm:w-4 h-3 sm:h-4 mr-2 inline" />Downloaded as PNG</>
          ) : (
            <><FileImage className="w-3 sm:w-4 h-3 sm:h-4 mr-2 inline" />Download as PNG Image</>
          )}
        </Button>
      </div>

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
