import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { OccasionThemeId } from '../types/kaam';
import {
  isValidOccasionThemeId,
  loadCachedOccasionTheme,
  normalizeOccasionThemeId,
  OCCASION_THEMES,
  saveCachedOccasionTheme,
  sanitizeThemeCustomNote,
  type OccasionThemeDefinition,
} from '../utils/kaamLogic';
import { useAuth } from './AuthContext';

interface ThemeContextValue {
  occasionTheme: OccasionThemeId;
  themeDef: OccasionThemeDefinition;
  customNote: string;
  updatedBy: string;
  savingTheme: boolean;
  themeError: string;
  themeSuccess: string;
  setOccasionTheme: (
    nextTheme: OccasionThemeId,
    options?: { customNote?: string; persist?: boolean }
  ) => Promise<void>;
  clearThemeFeedback: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function extractThemeFromUrl(initialUrl?: string): OccasionThemeId | null {
  let rawSearch = '';
  if (typeof initialUrl === 'string' && initialUrl.length > 0) {
    const qIndex = initialUrl.indexOf('?');
    rawSearch = qIndex >= 0 ? initialUrl.slice(qIndex) : '';
  } else if (typeof window !== 'undefined') {
    rawSearch = window.location.search;
  }
  if (!rawSearch) return null;
  const urlTheme = new URLSearchParams(rawSearch).get('theme');
  return urlTheme && isValidOccasionThemeId(urlTheme) ? urlTheme : null;
}

export function ThemeProvider({
  children,
  initialUrl,
}: {
  children: ReactNode;
  initialUrl?: string;
}) {
  const { user, isStaff } = useAuth();

  const [occasionTheme, setOccasionThemeState] = useState<OccasionThemeId>(
    () => extractThemeFromUrl(initialUrl) ?? 'simple'
  );

  const [customNote, setCustomNote] = useState<string>('');

  const [updatedBy, setUpdatedBy] = useState<string>('');
  const [savingTheme, setSavingTheme] = useState(false);
  const [themeError, setThemeError] = useState('');
  const [themeSuccess, setThemeSuccess] = useState('');

  // Keep <html data-occasion-theme="..."> synced whenever occasionTheme changes
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.occasionTheme = occasionTheme;
  }, [occasionTheme]);

  // Hydrate cached theme & subscribe to global Firestore theme setting
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urlTheme = extractThemeFromUrl();
    if (urlTheme) {
      // Allow intentional URL preview override without overwriting from cache or Firestore
      setOccasionThemeState(urlTheme);
      document.documentElement.dataset.occasionTheme = urlTheme;
      return;
    }

    const cached = loadCachedOccasionTheme();
    if (cached.occasionTheme !== 'simple' || cached.customNote) {
      setOccasionThemeState(cached.occasionTheme);
      setCustomNote(cached.customNote);
      document.documentElement.dataset.occasionTheme = cached.occasionTheme;
    }

    let active = true;
    let unsubscribe = () => {};
    let idleHandle: number | null = null;
    let timeoutHandle: number | null = null;

    const connectThemeListener = () => {
      if (!active) return;
      void import('../services/firestoreService')
        .then(({ subscribeSiteTheme }) => {
          if (!active) return;
          unsubscribe = subscribeSiteTheme(
            (remote) => {
              if (!remote) {
                setOccasionThemeState('simple');
                setCustomNote('');
                setUpdatedBy('');
                saveCachedOccasionTheme('simple', '');
                return;
              }
              setOccasionThemeState(remote.occasionTheme);
              setCustomNote(remote.customNote);
              setUpdatedBy(remote.updatedBy);
              saveCachedOccasionTheme(remote.occasionTheme, remote.customNote);
            },
            () => {
              // Keep cached/default theme gracefully on transient offline error
            }
          );
        })
        .catch(() => {
          // Keep cached/default theme gracefully on transient offline error
        });
    };

    const isAdminRoute = window.location.pathname.toLowerCase().startsWith('/admin');
    if (isAdminRoute) {
      connectThemeListener();
    } else if (typeof window.requestIdleCallback === 'function') {
      idleHandle = window.requestIdleCallback(connectThemeListener, { timeout: 900 });
    } else {
      timeoutHandle = window.setTimeout(connectThemeListener, 250);
    }

    return () => {
      active = false;
      if (idleHandle !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle);
      }
      unsubscribe();
    };
  }, []);

  const clearThemeFeedback = useCallback(() => {
    setThemeError('');
    setThemeSuccess('');
  }, []);

  const setOccasionTheme = useCallback(
    async (
      nextTheme: OccasionThemeId,
      options?: { customNote?: string; persist?: boolean }
    ) => {
      const normalized = normalizeOccasionThemeId(nextTheme);
      const nextNote =
        options?.customNote !== undefined
          ? sanitizeThemeCustomNote(options.customNote)
          : normalized === 'simple'
            ? ''
            : customNote;

      setThemeError('');
      setThemeSuccess('');
      setOccasionThemeState(normalized);
      setCustomNote(nextNote);
      saveCachedOccasionTheme(normalized, nextNote);
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.occasionTheme = normalized;
      }

      const shouldPersist = options?.persist !== false;
      if (shouldPersist && isStaff && user?.emailVerified && user.email) {
        setSavingTheme(true);
        try {
          const { updateSiteOccasionTheme } = await import('../services/firestoreService');
          await updateSiteOccasionTheme({
            occasionTheme: normalized,
            customNote: nextNote,
            updatedBy: user.email,
          });
          setUpdatedBy(user.email);
          setThemeSuccess(
            normalized === 'simple'
              ? 'Reset to Simple theme across the entire platform.'
              : `${OCCASION_THEMES[normalized].nameEn} theme activated live across the entire website & dashboard.`
          );
        } catch (err) {
          setThemeError(
            err instanceof Error ? err.message : 'Unable to save theme setting.'
          );
        } finally {
          setSavingTheme(false);
        }
      } else {
        setThemeSuccess(
          normalized === 'simple'
            ? 'Switched to Simple theme.'
            : `${OCCASION_THEMES[normalized].nameEn} theme applied.`
        );
      }
    },
    [customNote, isStaff, user]
  );

  const value = useMemo<ThemeContextValue>(
    () => ({
      occasionTheme,
      themeDef: OCCASION_THEMES[occasionTheme],
      customNote,
      updatedBy,
      savingTheme,
      themeError,
      themeSuccess,
      setOccasionTheme,
      clearThemeFeedback,
    }),
    [
      occasionTheme,
      customNote,
      updatedBy,
      savingTheme,
      themeError,
      themeSuccess,
      setOccasionTheme,
      clearThemeFeedback,
    ]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      occasionTheme: 'simple',
      themeDef: OCCASION_THEMES.simple,
      customNote: '',
      updatedBy: '',
      savingTheme: false,
      themeError: '',
      themeSuccess: '',
      setOccasionTheme: async () => undefined,
      clearThemeFeedback: () => undefined,
    };
  }
  return ctx;
}
