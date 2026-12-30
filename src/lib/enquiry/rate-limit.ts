import "server-only";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const MAX_TRACKED_CLIENTS = 5000;

/**
 * Sliding window kept in memory. Each server instance counts separately, so this slows
 * down casual abuse. For strict limits, add a rule at the hosting provider's firewall.
 */
const requestsByClient = new Map<string, readonly number[]>();

export function isRateLimited(client: string, now: number = Date.now()): boolean {
  const recent = (requestsByClient.get(client) ?? []).filter((time) => now - time < WINDOW_MS);
  const limited = recent.length >= MAX_REQUESTS_PER_WINDOW;

  // Re-inserting keeps the map ordered by last use, so the first key is always the stalest.
  requestsByClient.delete(client);
  requestsByClient.set(client, limited ? recent : [...recent, now]);
  if (requestsByClient.size > MAX_TRACKED_CLIENTS) {
    const stalest = requestsByClient.keys().next();
    if (!stalest.done) requestsByClient.delete(stalest.value);
  }
  return limited;
}
