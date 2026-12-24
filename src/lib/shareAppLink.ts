export function getAppShareUrl(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.location.origin || window.location.href.split('#')[0];
  } catch {
    return '';
  }
}

export async function copyAppLink(url = getAppShareUrl()): Promise<boolean> {
  if (!url) return false;
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      return true;
    }
  } catch {
    // Fallback below for restricted iframes or insecure contexts
  }
  try {
    if (typeof document === 'undefined') return false;
    const textarea = document.createElement('textarea');
    textarea.value = url;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function shareAppLink(params?: {
  title?: string;
  text?: string;
  url?: string;
}): Promise<'shared' | 'copied' | 'cancelled' | 'failed'> {
  const url = params?.url || getAppShareUrl();
  if (!url) return 'failed';
  const title = params?.title || 'Radar Match';
  const text =
    params?.text ||
    'Découvre Radar Match : scores en direct, analyses IA et pronostics VIP Élite.';

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      return 'shared';
    } catch (err) {
      const name = err instanceof Error ? err.name : '';
      if (name === 'AbortError') return 'cancelled';
      // Fall back to copying link if Web Share fails in iframe/browser
    }
  }

  const copied = await copyAppLink(url);
  return copied ? 'copied' : 'failed';
}
