import {
  CheckCircle2,
  Circle,
  HeartHandshake,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  SAFETY_CHECKLIST_SECTIONS,
  type SafetyChecklistSection,
} from '../utils/kaamLogic';
import type { AppRoute } from './Navbar';

interface SafetyTipsProps {
  open: boolean;
  onClose: () => void;
  navigate?: (route: AppRoute) => void;
}

export function SafetyTips({ open, onClose, navigate }: SafetyTipsProps) {
  const [activeSectionId, setActiveSectionId] = useState<'all' | SafetyChecklistSection['id']>('all');
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const allItems = SAFETY_CHECKLIST_SECTIONS.flatMap((s) => s.items);
  const checkedCount = allItems.filter((item) => checkedIds[item.id]).length;
  const visibleSections =
    activeSectionId === 'all'
      ? SAFETY_CHECKLIST_SECTIONS
      : SAFETY_CHECKLIST_SECTIONS.filter((s) => s.id === activeSectionId);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const sectionIcon = (id: SafetyChecklistSection['id']) => {
    if (id === 'worker') return <UserCheck className="w-4 h-4 text-teal-700 shrink-0" />;
    if (id === 'client') return <HeartHandshake className="w-4 h-4 text-amber-700 shrink-0" />;
    return <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="safety-tips-modal-title"
      data-testid="safety-tips-modal"
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden bg-white border border-slate-200 rounded-2xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="shrink-0 bg-white border-b border-slate-200 px-6 py-4 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0" />
              <h2
                id="safety-tips-modal-title"
                className="text-lg font-bold text-slate-900"
              >
                Safety &amp; Conduct Guidelines
              </h2>
            </div>
            <p className="text-xs text-slate-600">
              Respectful behavior, kindness, and safety safeguards for every Kaam worker and client visit.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Safety & Conduct guidelines"
            className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="shrink-0 px-6 pt-4 pb-3 border-b border-slate-100 bg-white">
          {/* Interactive Progress + Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FAFAF9] border border-slate-200 rounded-xl p-3">
            <div
              role="tablist"
              aria-label="Filter safety and conduct guidelines"
              className="flex flex-wrap items-center gap-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeSectionId === 'all'}
                onClick={() => setActiveSectionId('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeSectionId === 'all'
                    ? 'bg-teal-700 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-teal-700'
                }`}
              >
                All ({allItems.length})
              </button>
              {SAFETY_CHECKLIST_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSectionId === sec.id}
                  onClick={() => setActiveSectionId(sec.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeSectionId === sec.id
                      ? 'bg-teal-700 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-teal-700'
                  }`}
                >
                  {sec.id === 'worker'
                    ? 'Workers'
                    : sec.id === 'client'
                      ? 'Clients'
                      : 'Security'}
                </button>
              ))}
            </div>

            <span className="text-xs font-semibold font-mono-tabular text-teal-800 whitespace-nowrap">
              {checkedCount}/{allItems.length} reviewed
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Checklist Sections */}
          <div className="space-y-5">
            {visibleSections.map((section) => (
              <section key={section.id} className="space-y-2.5">
                <div className="flex items-start gap-2">
                  <div className="mt-0.5">{sectionIcon(section.id)}</div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{section.label}</h3>
                    <p className="text-xs text-slate-500">{section.subtitle}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  {section.items.map((item) => {
                    const isChecked = Boolean(checkedIds[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        onClick={() => toggleItem(item.id)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start gap-3 ${
                          isChecked
                            ? 'bg-teal-50/70 border-teal-300'
                            : 'bg-[#FAFAF9] border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {isChecked ? (
                          <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-0.5 min-w-0">
                          <span className="block text-xs font-bold text-slate-900">
                            {item.title}
                          </span>
                          <span className="block text-xs text-slate-600 leading-relaxed">
                            {item.guidance}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>

        <footer className="shrink-0 border-t border-slate-200 bg-[#FAFAF9] px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            {navigate && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/worker-policy');
                  }}
                  className="font-semibold text-teal-800 hover:underline"
                >
                  Full Worker Policy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/client-policy');
                  }}
                  className="font-semibold text-teal-800 hover:underline"
                >
                  Full Client Policy
                </button>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap"
          >
            Got It
          </button>
        </footer>
      </div>
    </div>
  );
}
