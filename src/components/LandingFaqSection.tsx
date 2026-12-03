import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Search,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { TranslationDict } from '../context/LanguageContext';
import { LANDING_FAQ_ITEMS, type FaqActionTarget, type FaqCategory } from '../data/faq';
import type { AppLanguage } from '../types/kaam';
import {
  areAllFaqItemsExpanded,
  buildFaqPageJsonLd,
  getFaqCategoryCounts,
  searchAndFilterFaqItems,
  toggleAccordionItemId,
} from '../utils/kaamLogic';
import type { AppRoute } from './Navbar';

interface LandingFaqSectionProps {
  language: AppLanguage;
  t: TranslationDict;
  onPostTask: () => void;
  onNavigate?: (route: AppRoute, query?: string) => void;
}

export function LandingFaqSection({
  language,
  t,
  onPostTask,
  onNavigate,
}: LandingFaqSectionProps) {
  const [category, setCategory] = useState<FaqCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<string[]>([LANDING_FAQ_ITEMS[0].id]);

  useEffect(() => {
    const schemaId = 'kaam-faq-jsonld';
    let scriptEl = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(buildFaqPageJsonLd(LANDING_FAQ_ITEMS, language));
  }, [language]);

  const counts = getFaqCategoryCounts(LANDING_FAQ_ITEMS);
  const visibleItems = searchAndFilterFaqItems(LANDING_FAQ_ITEMS, category, searchQuery, language);
  const allExpanded = areAllFaqItemsExpanded(visibleItems, expandedIds);

  const categoryTabs: Array<{ id: FaqCategory; label: string; count: number }> = [
    { id: 'all', label: t.faqFilterAll, count: counts.all },
    { id: 'booking', label: t.faqFilterBooking, count: counts.booking },
    { id: 'payment', label: t.faqFilterPayment, count: counts.payment },
    { id: 'service', label: t.faqFilterService, count: counts.service },
  ];

  const handleCategoryChange = (nextCategory: FaqCategory) => {
    setCategory(nextCategory);
    const filtered = searchAndFilterFaqItems(
      LANDING_FAQ_ITEMS,
      nextCategory,
      searchQuery,
      language
    );
    if (filtered.length > 0 && !filtered.some((item) => expandedIds.includes(item.id))) {
      setExpandedIds((prev) => [...prev, filtered[0].id]);
    }
  };

  const handleToggleItem = (id: string) => {
    setExpandedIds((prev) => toggleAccordionItemId(prev, id, true));
  };

  const handleToggleExpandAll = () => {
    if (visibleItems.length === 0) return;
    const visibleIdSet = new Set(visibleItems.map((item) => item.id));
    if (allExpanded) {
      setExpandedIds((prev) => prev.filter((id) => !visibleIdSet.has(id)));
    } else {
      setExpandedIds((prev) => Array.from(new Set([...prev, ...visibleItems.map((i) => i.id)])));
    }
  };

  const handleResetFilters = () => {
    setCategory('all');
    setSearchQuery('');
    setExpandedIds([LANDING_FAQ_ITEMS[0].id]);
  };

  const handleActionClick = (target: FaqActionTarget) => {
    if (target === 'post_task') {
      onPostTask();
      return;
    }
    if (target === 'worker_signup') {
      if (onNavigate) {
        onNavigate('/signup');
      } else {
        window.location.href = '/signup';
      }
      return;
    }
    if (target === 'contact') {
      if (onNavigate) {
        onNavigate('/contact');
      } else {
        window.location.href = '/contact';
      }
      return;
    }
    if (target === 'coverage_map') {
      const mapEl = document.getElementById('coverage-map');
      if (mapEl) {
        mapEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const getActionHref = (target: FaqActionTarget): string => {
    if (target === 'post_task') return '/app?post=1';
    if (target === 'worker_signup') return '/signup';
    if (target === 'contact') return '/contact';
    return '#coverage-map';
  };

  return (
    <section
      id="faq"
      dir={language === 'ur' ? 'rtl' : 'ltr'}
      className="scroll-mt-16 bg-white border-t border-slate-200 py-14 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Summary & Helpful Quick Actions */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-teal-700">{t.faqEyebrow}</p>
              <h2
                className={`text-3xl font-bold tracking-tight text-slate-900 text-balance ${
                  language === 'ur' ? 'font-urdu leading-[1.65]' : ''
                }`}
              >
                {t.faqHeading}
              </h2>
              <p
                className={`text-sm text-slate-600 leading-relaxed ${
                  language === 'ur' ? 'font-urdu leading-[1.75]' : ''
                }`}
              >
                {t.faqSubheading}
              </p>
            </div>

            <div className="bg-[#FAFAF9] border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="space-y-1">
                <p
                  className={`text-sm font-semibold text-slate-900 ${
                    language === 'ur' ? 'font-urdu leading-[1.6]' : ''
                  }`}
                >
                  {language === 'ur'
                    ? 'مزید رہنمائی یا براہ راست مدد چاہیے؟'
                    : 'Need direct help or ready to hire?'}
                </p>
                <p
                  className={`text-xs text-slate-600 leading-relaxed ${
                    language === 'ur' ? 'font-urdu leading-[1.7]' : ''
                  }`}
                >
                  {t.faqCtaPrompt}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <a
                  href="/app?post=1"
                  onClick={(e) => {
                    e.preventDefault();
                    onPostTask();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  <span>{t.heroPrimaryCta}</span>
                  <ArrowRight className={`w-4 h-4 ${language === 'ur' ? 'rotate-180' : ''}`} />
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleActionClick('contact');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-teal-700 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  <span>{t.navContact}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Interactive Filter, Search & Multi-Open Accordion */}
          <div className="lg:col-span-8 space-y-5">
            <div className="space-y-3">
              {/* Category Tabs */}
              <div
                role="tablist"
                aria-label="FAQ categories"
                className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1 p-1 bg-[#FAFAF9] border border-slate-200 rounded-xl w-full sm:w-auto"
              >
                {categoryTabs.map((tab) => {
                  const active = category === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleCategoryChange(tab.id)}
                      className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center sm:justify-start gap-1.5 ${
                        active
                          ? 'bg-white text-teal-800 border border-slate-200 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      } ${language === 'ur' ? 'font-urdu' : ''}`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`font-mono-tabular text-[11px] ${
                          active ? 'text-teal-700' : 'text-slate-400'
                        }`}
                      >
                        ({tab.count})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Input + Expand/Collapse All */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <div className="relative flex-1">
                  <label htmlFor="landing-faq-search" className="sr-only">
                    {t.faqSearchPlaceholder}
                  </label>
                  <Search
                    aria-hidden="true"
                    className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                      language === 'ur' ? 'right-3.5' : 'left-3.5'
                    }`}
                  />
                  <input
                    id="landing-faq-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.faqSearchPlaceholder}
                    className={`w-full min-h-[44px] bg-[#FAFAF9] border border-slate-200 focus:border-teal-700 focus:bg-white rounded-xl py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors ${
                      language === 'ur' ? 'pr-10 pl-10 font-urdu text-right' : 'pl-10 pr-10'
                    }`}
                  />
                  {searchQuery.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={t.faqSearchClear}
                      className={`absolute top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors ${
                        language === 'ur' ? 'left-1.5' : 'right-1.5'
                      }`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleToggleExpandAll}
                  disabled={visibleItems.length === 0}
                  className={`min-h-[44px] px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 bg-[#FAFAF9] hover:bg-white hover:border-teal-700 text-slate-700 hover:text-teal-800 transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                    language === 'ur' ? 'font-urdu' : ''
                  }`}
                >
                  {allExpanded ? t.faqCollapseAll : t.faqExpandAll}
                </button>
              </div>
            </div>

            {visibleItems.length === 0 ? (
              <div className="border border-slate-200 rounded-2xl bg-[#FAFAF9] p-8 text-center space-y-3">
                <HelpCircle className="w-7 h-7 text-slate-400 mx-auto" aria-hidden="true" />
                <div className="space-y-1">
                  <p
                    className={`text-base font-bold text-slate-900 ${
                      language === 'ur' ? 'font-urdu' : ''
                    }`}
                  >
                    {t.faqNoMatchesTitle}
                  </p>
                  <p
                    className={`text-sm text-slate-600 ${
                      language === 'ur' ? 'font-urdu leading-[1.7]' : ''
                    }`}
                  >
                    {t.faqNoMatchesDesc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className={`inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors ${
                    language === 'ur' ? 'font-urdu' : ''
                  }`}
                >
                  {t.faqNoMatchesReset}
                </button>
              </div>
            ) : (
              <div
                data-testid="faq-accordion-list"
                className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-[#FAFAF9] overflow-hidden"
              >
                {visibleItems.map((item, idx) => {
                  const isOpen = expandedIds.includes(item.id);
                  const panelId = `${item.id}-panel`;
                  const buttonId = `${item.id}-button`;
                  const question = language === 'ur' ? item.questionUr : item.questionEn;
                  const answer = language === 'ur' ? item.answerUr : item.answerEn;
                  const highlights = language === 'ur' ? item.highlightsUr : item.highlightsEn;
                  const actionLabel = item.action
                    ? language === 'ur'
                      ? item.action.labelUr
                      : item.action.labelEn
                    : '';
                  const categoryLabel =
                    item.category === 'booking'
                      ? t.faqFilterBooking
                      : item.category === 'payment'
                        ? t.faqFilterPayment
                        : t.faqFilterService;
                  const itemNumber = String(idx + 1).padStart(2, '0');

                  return (
                    <div
                      key={item.id}
                      className={`transition-colors duration-150 ${
                        isOpen ? 'bg-white' : 'bg-[#FAFAF9]'
                      }`}
                    >
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => handleToggleItem(item.id)}
                          className={`w-full px-6 py-5 flex items-start justify-between gap-4 hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-teal-700 ${
                            language === 'ur' ? 'text-right' : 'text-left'
                          }`}
                        >
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                              <span className="font-mono-tabular font-semibold text-teal-700">
                                {itemNumber}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span
                                className={`font-medium text-teal-700 ${
                                  language === 'ur' ? 'font-urdu' : ''
                                }`}
                              >
                                {categoryLabel}
                              </span>
                            </div>
                            <span
                              className={`block text-base sm:text-[17px] font-bold text-slate-900 ${
                                language === 'ur' ? 'font-urdu leading-[1.55]' : 'leading-snug'
                              }`}
                            >
                              {question}
                            </span>
                          </div>
                          <span
                            aria-hidden="true"
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                              isOpen ? 'bg-teal-50 text-teal-700' : 'text-slate-500'
                            }`}
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </span>
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        aria-hidden={!isOpen}
                        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                          isOpen
                            ? 'grid-rows-[1fr] opacity-100 visible'
                            : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-6 pb-6 pt-1 space-y-4 max-w-3xl">
                            <p
                              className={`text-sm text-slate-700 leading-relaxed ${
                                language === 'ur' ? 'font-urdu leading-[1.8]' : ''
                              }`}
                            >
                              {answer}
                            </p>

                            {highlights && highlights.length > 0 && (
                              <ul className="space-y-2 pt-3 border-t border-slate-200/80">
                                {highlights.map((point) => (
                                  <li
                                    key={point}
                                    className={`flex items-start gap-2.5 text-sm text-slate-700 ${
                                      language === 'ur' ? 'font-urdu leading-[1.7]' : ''
                                    }`}
                                  >
                                    <CheckCircle2
                                      aria-hidden="true"
                                      className="w-4 h-4 text-teal-700 shrink-0 mt-0.5"
                                    />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            {item.action && actionLabel && (
                              <div className="pt-1">
                                <a
                                  href={getActionHref(item.action.target)}
                                  tabIndex={isOpen ? 0 : -1}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleActionClick(item.action!.target);
                                  }}
                                  className={`inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 hover:underline underline-offset-4 transition-colors ${
                                    language === 'ur' ? 'font-urdu' : ''
                                  }`}
                                >
                                  <span>{actionLabel}</span>
                                  <ArrowRight
                                    className={`w-4 h-4 ${language === 'ur' ? 'rotate-180' : ''}`}
                                  />
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
