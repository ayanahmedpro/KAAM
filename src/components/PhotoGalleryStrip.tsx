import { Camera, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface PhotoGalleryStripProps {
  photos?: string[];
  label: string;
  emptyText?: string;
}

export function PhotoGalleryStrip({ photos, label, emptyText }: PhotoGalleryStripProps) {
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!zoomSrc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomSrc(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomSrc]);

  if (!photos || photos.length === 0) {
    return emptyText ? <p className="text-xs text-slate-500">{emptyText}</p> : null;
  }

  return (
    <div className="space-y-1.5">
      <p className="text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5">
        <Camera className="w-3.5 h-3.5 text-teal-700" />
        <span>{label}</span>
      </p>
      <div className="flex flex-wrap gap-2">
        {photos.map((src, index) => (
          <button
            key={`${label}-${index}`}
            type="button"
            onClick={() => setZoomSrc(src)}
            aria-label={`Enlarge ${label} ${index + 1}`}
            className="w-24 h-20 rounded-xl overflow-hidden border border-slate-200 hover:border-teal-700 bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <img
              src={src}
              alt={`${label} ${index + 1}`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {zoomSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${label} full view`}
          className="fixed inset-0 z-50 bg-slate-900/75 p-4 flex items-center justify-center"
          onClick={() => setZoomSrc(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-2xl p-4 space-y-3 border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold text-slate-900">{label}</p>
              <button
                type="button"
                onClick={() => setZoomSrc(null)}
                aria-label="Close photo preview"
                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={zoomSrc}
              alt={`${label} preview`}
              loading="lazy"
              decoding="async"
              className="w-full max-h-[70vh] object-contain rounded-xl bg-slate-50"
            />
          </div>
        </div>
      )}
    </div>
  );
}
