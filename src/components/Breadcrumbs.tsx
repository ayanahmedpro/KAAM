import { ChevronRight, Home } from 'lucide-react';
import { getBreadcrumbsForRoute, type AppRoute } from '../utils/seo';

interface BreadcrumbsProps {
  route: AppRoute;
  navigate: (route: AppRoute, query?: string) => void;
  className?: string;
}

export function Breadcrumbs({ route, navigate, className = '' }: BreadcrumbsProps) {
  if (route === '/') return null;

  const items = getBreadcrumbsForRoute(route);

  return (
    <nav
      aria-label="Breadcrumb"
      className={`text-xs font-medium text-slate-600 ${className}`}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.route}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className="w-3.5 h-3.5 text-slate-400 shrink-0"
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span aria-current="page" className="font-semibold text-teal-700">
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.route);
                  }}
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-teal-700 hover:underline underline-offset-4 transition-colors"
                >
                  {idx === 0 && <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                  <span>{item.label}</span>
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
