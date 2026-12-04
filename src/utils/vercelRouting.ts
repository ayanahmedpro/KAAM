function readFirstHeaderValue(
  headers: Record<string, string | string[] | undefined> | undefined,
  headerName: string
): string {
  if (!headers) return '';
  const raw = headers[headerName] ?? headers[headerName.toLowerCase()];
  const value = Array.isArray(raw) ? raw[0] : raw;
  return typeof value === 'string' ? value.trim() : '';
}

export function restoreVercelRequestUrl(
  rawUrl: string | undefined,
  headers?: Record<string, string | string[] | undefined>
): string {
  const inputUrl = rawUrl && rawUrl.trim() ? rawUrl.trim() : '/';
  let parsed: URL;
  try {
    parsed = new URL(inputUrl, 'http://localhost');
  } catch {
    return inputUrl;
  }

  const kaamPath = parsed.searchParams.get('__kaamPath');
  if (kaamPath && kaamPath.startsWith('/')) {
    parsed.searchParams.delete('__kaamPath');
    const cleanPath = kaamPath.replace(/^\/+/, '/');
    const remainingSearch = parsed.searchParams.toString();
    return remainingSearch ? `${cleanPath}?${remainingSearch}` : cleanPath;
  }

  if (parsed.pathname === '/api/index' || parsed.pathname === '/api/index.mjs') {
    const candidates = [
      readFirstHeaderValue(headers, 'x-vercel-original-url'),
      readFirstHeaderValue(headers, 'x-invoke-path'),
      readFirstHeaderValue(headers, 'x-matched-path'),
    ];
    for (const candidate of candidates) {
      if (!candidate) continue;
      let candidatePath = candidate;
      let candidateSearch = '';
      try {
        const parsedCandidate = new URL(candidate, 'http://localhost');
        candidatePath = parsedCandidate.pathname;
        candidateSearch = parsedCandidate.search;
      } catch {
        // Fallback to raw header string as path
      }
      if (
        (candidatePath.startsWith('/api/') &&
          candidatePath !== '/api/index' &&
          candidatePath !== '/api/index.mjs') ||
        candidatePath === '/robots.txt' ||
        candidatePath === '/sitemap.xml'
      ) {
        const searchToKeep = candidateSearch || parsed.search;
        return `${candidatePath}${searchToKeep}`;
      }
    }
  }

  return `${parsed.pathname}${parsed.search}`;
}
