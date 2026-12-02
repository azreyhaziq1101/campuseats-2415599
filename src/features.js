export const MAX_RECENT = 5

// Newest first, no duplicates, at most max items. Does not change the original.
export function addToRecent(recent, entry, max = MAX_RECENT) {
  return [entry, ...recent.filter((r) => r.id !== entry.id)].slice(0, max)
}