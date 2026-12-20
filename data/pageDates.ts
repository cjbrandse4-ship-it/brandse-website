// Last substantive content update per route (YYYY-MM-DD).
// Baked from git history at authoring time — bump a date whenever a page's
// content changes materially. Three consumers read this and stay in sync:
// the visible "Last updated" line, schema dateModified, and sitemap lastmod.
export const pageDates: Record<string, string> = {
  '/tree-removal': '2026-12-20',
  '/stump-grinding': '2026-11-01',
  '/tree-trimming': '2026-11-02',
  '/hedge-trimming': '2026-11-02',
  '/tree-planting': '2026-11-01',
  '/emergency-services': '2026-11-02',
  '/hard-to-reach-tree-removal': '2026-07-14',
  '/tree-removal-cost': '2026-12-20',
  '/christmas-lights': '2026-09-13',
};

const cityUpdates: Record<string, string> = {
  'pointe-claire': '2026-12-20',
  beaconsfield: '2026-12-20',
  dorval: '2026-12-20',
  kirkland: '2026-12-20',
  'saint-lazare': '2026-12-20',
  hudson: '2026-12-20',
  'les-cedres': '2026-12-20',
  pincourt: '2026-12-20',
};

export function cityPageDate(slug: string) {
  return cityUpdates[slug] ?? '2026-08-30';
}

export function formatUpdated(iso: string, lang: 'en' | 'fr'): string {
  // SSG-safe: deterministic input, same output server + client.
  const d = new Date(iso + 'T00:00:00');
  const month = d.toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-CA', { month: 'long', year: 'numeric' });
  return lang === 'fr' ? `Mis à jour : ${month}` : `Last updated: ${month}`;
}
