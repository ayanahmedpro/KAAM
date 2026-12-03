import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  MapPin,
  ShieldCheck,
  Star,
  Wrench,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { AppLanguage } from '../types/kaam';

interface HeroWorkflowAnimationProps {
  language: AppLanguage;
  onPostTask: () => void;
}

const STEP_COUNT = 4;
const AUTO_ADVANCE_MS = 4000;

export function HeroWorkflowAnimation({ language, onPostTask }: HeroWorkflowAnimationProps) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % STEP_COUNT);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [paused, prefersReducedMotion]);

  const isUr = language === 'ur';

  const stepTabs = isUr
    ? ['01 فہرست', '02 نقشہ', '03 آفرز', '04 تکمیل']
    : ['01 Scope', '02 Map', '03 Offers', '04 Done'];

  return (
    <div
      data-testid="hero-workflow-animation"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-[380px] sm:h-[420px] lg:h-[440px] rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm flex flex-col justify-between"
    >
      {/* Top Interactive Step Bar */}
      <div className="px-4 sm:px-5 pt-4 pb-3 border-b border-slate-200 bg-[#FAFAF9] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
          <Wrench className="w-4 h-4 text-teal-700 shrink-0" />
          <span className={isUr ? 'font-urdu text-sm' : ''}>
            {isUr ? 'کام بُکنگ کا لائیو نمونہ' : 'Live Kaam Booking Flow'}
          </span>
        </div>

        <div
          role="tablist"
          aria-label={isUr ? 'بکنگ کے مراحل' : 'Booking workflow preview steps'}
          className="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1"
        >
          {stepTabs.map((label, idx) => {
            const active = step === idx;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setStep(idx);
                  setPaused(true);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-teal-700 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                } ${isUr ? 'font-urdu' : ''}`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Center Stage */}
      <div className="relative flex-1 p-4 sm:p-6 overflow-hidden flex items-center justify-center bg-gradient-to-br from-white via-[#FAFAF9] to-teal-50/40">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="stage-scope"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.32 }}
              className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3.5"
            >
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <span className="text-[11px] font-semibold text-teal-700">
                    {isUr ? 'مرحلہ 1 · واضح کام' : 'Step 1 · Structured Work Scope'}
                  </span>
                  <h3 className={`text-base font-bold text-slate-900 ${isUr ? 'font-urdu' : ''}`}>
                    {isUr ? 'پلمبر · کچن اور باتھ روم مرمت' : 'Plumber · Kitchen & Sink Repair'}
                  </h3>
                </div>
                <ClipboardCheck className="w-5 h-5 text-teal-700 shrink-0" />
              </div>

              <div className="space-y-2">
                {[
                  isUr ? 'کچن سنک کا نل تبدیل کرنا' : 'Replace leaking kitchen sink tap',
                  isUr ? 'واش بیسن پائپ کی صفائی' : 'Clear washroom drain trap',
                  isUr ? 'پانی کی موٹر والو چیک' : 'Inspect water motor pressure valve',
                ].map((task, idx) => (
                  <motion.div
                    key={task}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: prefersReducedMotion ? 0 : idx * 0.14, duration: 0.28 }}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#FAFAF9] border border-slate-200 text-xs text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                    <span className={isUr ? 'font-urdu text-sm' : 'font-medium'}>{task}</span>
                  </motion.div>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between text-xs">
                <span className={`text-slate-600 ${isUr ? 'font-urdu' : ''}`}>
                  {isUr ? 'آپ کی پیشکش کردہ قیمت' : 'Your starting offer'}
                </span>
                <span className="font-mono-tabular text-base font-extrabold text-teal-800">
                  Rs. 1,800
                </span>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="stage-map"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.32 }}
              className="w-full max-w-md bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
            >
              <div className="relative h-44 bg-[#F1F5F2] border-b border-slate-200 overflow-hidden">
                {/* Subtle street grid lines */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-55"
                  viewBox="0 0 400 180"
                  aria-hidden="true"
                >
                  <path d="M0 45 H400 M0 110 H400 M85 0 V180 M220 0 V180 M330 0 V180" stroke="#CBD5E1" strokeWidth="2" />
                  <path d="M35 160 Q 170 90 365 28" stroke="#0F766E" strokeWidth="2.5" strokeDasharray="5 5" fill="none" />
                </svg>

                {/* Animated neighborhood customer pin */}
                <motion.div
                  initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.35 }}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-md flex items-center gap-1.5 whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <span>Gulberg III, Lahore</span>
                </motion.div>

                {/* Nearby worker pins */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: prefersReducedMotion ? 0 : 0.2, duration: 0.3 }}
                  className="absolute left-8 top-6 px-2.5 py-1 rounded-lg bg-white border border-teal-700 text-[11px] font-semibold text-teal-900 shadow-xs whitespace-nowrap"
                >
                  Tariq · 1.1 km
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: prefersReducedMotion ? 0 : 0.35, duration: 0.3 }}
                  className="absolute right-8 bottom-6 px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-[11px] font-semibold text-slate-800 shadow-xs whitespace-nowrap"
                >
                  Sajid · 1.8 km
                </motion.div>
              </div>

              <div className="p-4 flex items-center gap-3 bg-[#FAFAF9]">
                <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <p className={`font-bold text-slate-900 ${isUr ? 'font-urdu text-sm' : ''}`}>
                    {isUr
                      ? 'علاقے کا نام ظاہر، گھر کا پتہ اور فون محفوظ'
                      : 'Only neighborhood shown—exact address locked'}
                  </p>
                  <p className={`text-slate-600 mt-0.5 ${isUr ? 'font-urdu' : ''}`}>
                    {isUr
                      ? 'آفر قبول کرنے کے بعد ہی رابطہ نمبر کھلتا ہے'
                      : 'Shared only with the worker whose offer you accept.'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="stage-offers"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.32 }}
              className="w-full max-w-md space-y-3"
            >
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : 0.08, duration: 0.3 }}
                className="bg-white border-2 border-teal-700 rounded-2xl p-4 shadow-xs flex items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">Tariq Mahmood</span>
                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-amber-700">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      4.9 (28)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    {isUr
                      ? '1.1 کلومیٹر دور · آپ کی قیمت پر تیار'
                      : '1.1 km away · Matches your Rs. 1,800 offer'}
                  </p>
                </div>
                <div className="text-right space-y-1.5 shrink-0">
                  <span className="block font-mono-tabular text-sm font-extrabold text-teal-800">
                    Rs. 1,800
                  </span>
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-teal-700 text-white text-[11px] font-semibold">
                    {isUr ? 'منظور کریں' : 'Accept Offer'}
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : 0.22, duration: 0.3 }}
                className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">Sajid Khan</span>
                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-amber-700">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      4.8 (16)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    {isUr ? '1.8 کلومیٹر دور · ان باکس میسج دستیاب' : '1.8 km away · Can reach in 20 mins'}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono-tabular text-sm font-bold text-slate-800">Rs. 2,000</span>
                </div>
              </motion.div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="stage-done"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.32 }}
              className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`text-sm font-bold text-slate-900 ${isUr ? 'font-urdu' : ''}`}>
                      {isUr ? 'کام مکمل اور ریٹنگ محفوظ' : 'Work Completed & Verified'}
                    </h3>
                    <p className="text-xs text-slate-500">Gulberg III, Lahore · Tariq Mahmood</p>
                  </div>
                </div>
                <span className="font-mono-tabular text-sm font-extrabold text-teal-800">
                  Rs. 1,800
                </span>
              </div>

              {/* Animated Progress Track */}
              <div className="space-y-2">
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    initial={prefersReducedMotion ? { width: '100%' } : { width: '18%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: prefersReducedMotion ? 0 : 1.1, ease: 'easeOut' }}
                    className="h-full bg-teal-700 rounded-full"
                  />
                </div>
                <div className="grid grid-cols-4 text-[11px] font-semibold text-slate-600">
                  <span>Pending</span>
                  <span className="text-center">Accepted</span>
                  <span className="text-center">In Progress</span>
                  <span className="text-right text-teal-800">Completed</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FAFAF9] border border-slate-200 flex items-center justify-between gap-2 text-xs">
                <span className={`text-slate-700 ${isUr ? 'font-urdu' : ''}`}>
                  {isUr ? 'تصدیق شدہ صارف ریویو' : 'Customer review recorded'}
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-amber-700">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  5.0
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Progress & Quick CTA Bar */}
      <div className="px-4 sm:px-5 py-3 border-t border-slate-200 bg-white flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2, 3].map((idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Show step ${idx + 1}`}
              onClick={() => {
                setStep(idx);
                setPaused(true);
              }}
              className={`h-1.5 rounded-full transition-all ${
                step === idx ? 'w-7 bg-teal-700' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onPostTask}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 hover:underline underline-offset-4 whitespace-nowrap"
        >
          <span className={isUr ? 'font-urdu text-sm' : ''}>
            {isUr ? 'ابھی اپنا کام پوسٹ کریں' : 'Try it yourself — Post a Task'}
          </span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </button>
      </div>
    </div>
  );
}
