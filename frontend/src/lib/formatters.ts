/**
 * Shared formatting helpers for Indian currency, file sizes, and policy names.
 */

export function formatINR(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return '—';
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatPolicyTitle(rawName?: string, fallback: string = 'Policy Document'): string {
  if (!rawName) return fallback;
  return rawName
    .replace(/\.pdf$/i, '')
    .replace(/_/g, ' ')
    .replace(/\s+[a-f0-9]{8,}$/i, '')
    .trim() || fallback;
}
