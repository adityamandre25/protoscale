import crypto from "node:crypto";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000; // 5 minutes

const ipHits = new Map<string, number[]>();
const recentFingerprints = new Map<string, number>();

function pruneExpired(now: number) {
  for (const [ip, timestamps] of ipHits.entries()) {
    const valid = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
    if (valid.length === 0) {
      ipHits.delete(ip);
    } else {
      ipHits.set(ip, valid);
    }
  }
  for (const [hash, expiresAt] of recentFingerprints.entries()) {
    if (now >= expiresAt) {
      recentFingerprints.delete(hash);
    }
  }
}

export function checkRateLimit(ip: string): {
  allowed: boolean;
  retryAfterSeconds?: number;
} {
  const now = Date.now();
  pruneExpired(now);

  const hits = ipHits.get(ip) ?? [];
  if (hits.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = hits[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000)
    );
    return { allowed: false, retryAfterSeconds };
  }

  hits.push(now);
  ipHits.set(ip, hits);
  return { allowed: true };
}

export function computeSubmissionFingerprint(email: string, idea: string): string {
  const normalized = `${email.trim().toLowerCase()}::${idea.trim()}`;
  return crypto.createHash("sha256").update(normalized).digest("hex");
}

export function isDuplicateSubmission(fingerprint: string): boolean {
  const now = Date.now();
  const expiresAt = recentFingerprints.get(fingerprint);
  return typeof expiresAt === "number" && now < expiresAt;
}

export function recordSubmissionFingerprint(fingerprint: string): void {
  recentFingerprints.set(fingerprint, Date.now() + DUPLICATE_WINDOW_MS);
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
