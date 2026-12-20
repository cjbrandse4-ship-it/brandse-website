// Official municipal tree-bylaw / permit page per city slug.
// Every URL here was found via web search and LIVE-VERIFIED (fetched, content
// confirmed to be that municipality's tree-permit/bylaw information) before
// being added. Citing the authoritative source on each city page is a top
// AEO/GEO signal. Do NOT add a URL here without verifying it resolves.
// Cities absent from this map simply render no citation line.

export interface BylawLink {
  url: string;
  // Language of the target page — shown as a hint when it's French-only.
  lang: 'fr' | 'en' | 'both';
}

export const bylawLinks: Record<string, BylawLink> = {
  // On-island (Montreal agglomeration / boroughs)
  'pointe-claire': { url: 'https://www.pointe-claire.ca/permis-et-certificats/permis-arbres-et-pesticides/abattage-darbre', lang: 'fr' },
  'beaconsfield': { url: 'https://www.beaconsfield.ca/fr/services/urbanisme-et-permis/permis-et-certificats#abattage', lang: 'fr' },
  'kirkland': { url: 'https://www.ville.kirkland.qc.ca/services-aux-citoyens/permis-et-certificats/arbres', lang: 'fr' },
  'dollard-des-ormeaux': { url: 'https://ville.ddo.qc.ca/en/live/environment/arboriculture/certificate-of-tree-felling/', lang: 'both' },
  'dorval': { url: 'https://www.ville.dorval.qc.ca/fr/environnement-et-voirie/environnement/arbres-et-vegetaux', lang: 'fr' },
  'senneville': { url: 'https://www.senneville.ca/urbanisme-et-environnement/arbres/abattage-darbres/', lang: 'fr' },
  'baie-d-urfe': { url: 'https://www.baie-durfe.qc.ca/fr/nos-departements/page/certificat-abattage-darbre', lang: 'fr' },
  'pierrefonds': { url: 'https://montreal.ca/demarches/demander-un-permis-dabattage-darbre-sur-un-terrain-prive?arrondissement=Pierrefonds-Roxboro', lang: 'fr' },
  'sainte-anne-de-bellevue': { url: 'https://ville.sainte-anne-de-bellevue.qc.ca/citoyens/permis-certificats-et-formulaires', lang: 'fr' },
  'ile-bizard': { url: 'https://montreal.ca/demarches/demander-un-permis-dabattage-darbre-sur-un-terrain-prive', lang: 'fr' },
  'lachine': { url: 'https://montreal.ca/demarches/demander-un-permis-dabattage-darbres-sur-un-terrain-prive?arrondissement=Lachine', lang: 'fr' },
  // Off-island (Vaudreuil-Soulanges)
  'hudson': { url: 'https://hudson.quebec/en/services/urban-planning/permits-and-certificates/', lang: 'both' },
  'vaudreuil': { url: 'https://www.ville.vaudreuil-dorion.qc.ca/fr/environnement/protection-de-l-environnement/arbres', lang: 'fr' },
  'ile-perrot': { url: 'https://www.ile-perrot.qc.ca/services/environnement/arbres-et-vegetaux', lang: 'fr' },
  'notre-dame-de-l-ile-perrot': { url: 'https://www.ndip.org/demande-de-permis', lang: 'fr' },
  'terrasse-vaudreuil': { url: 'https://www.terrasse-vaudreuil.ca/services-aux-citoyens/urbanisme-permis/', lang: 'fr' },
  'pincourt': { url: 'https://villepincourt.qc.ca/citoyens/permis-et-urbanisme/abattage-d-arbre', lang: 'fr' },
  'rigaud': { url: 'https://www.ville.rigaud.qc.ca/permis-certificats-et-urbanisme/arbres', lang: 'fr' },
  'les-cedres': { url: 'https://www.ville.lescedres.qc.ca/services/urbanisme-et-environnement/permis-et-certificats', lang: 'fr' },
  'coteau-du-lac': { url: 'https://coteau-du-lac.com/services/urbanisme/permis-et-certificats', lang: 'fr' },
  'pointe-des-cascades': { url: 'https://www.pointe-des-cascades.com/services/services-aux-citoyens/urbanisme', lang: 'fr' },
  'saint-clet': { url: 'https://st-clet.com/fr/services/urbanisme', lang: 'fr' },
};

// Public guidance checked against the linked municipalities on 2026-12-20.
// Separate refundable security from the non-refundable cost of the work.
export const permitNotes = {
  beaconsfield: {
    en: 'For private property, Beaconsfield exempts trunks under 15 cm in diameter measured 15 cm above ground. When authorization is required, the city lists a $78 fee plus a $500 deposit for the first five trees. Add $100 to the deposit for each additional tree. The city refunds the deposit once its replacement conditions are met.',
    fr: 'Sur un terrain privé, Beaconsfield exempte les troncs de moins de 15 cm de diamètre mesuré à 15 cm du sol. Lorsque le certificat est requis, les frais sont de 78 $ et le dépôt est de 500 $ pour les cinq premiers arbres. Ajoutez 100 $ au dépôt par arbre supplémentaire. La Ville rembourse le dépôt lorsque ses conditions de remplacement sont remplies.',
  },
  dorval: {
    en: 'Dorval lists a $500 security deposit for tree removal applications, except for ash trees. Ask the city about replacement requirements and the proof needed for a refund.',
    fr: 'À Dorval, le dépôt de garantie est de 500 $ pour une demande d’abattage, sauf pour les frênes. Vérifiez les exigences de remplacement et les preuves requises pour le remboursement.',
  },
  'pointe-claire': {
    en: 'Pointe-Claire measures trunk diameter one metre above ground. Check the city’s authorization and replacement rules before booking. Confirm the current fee with the city.',
    fr: 'À Pointe-Claire, le diamètre du tronc se mesure à un mètre du sol. Vérifiez les conditions d’autorisation et de remplacement ainsi que les frais auprès de la Ville avant de réserver.',
  },
  kirkland: {
    en: 'Kirkland uses two trunk measurements to determine whether a certificate is needed. Check both with the city and confirm any current fee before scheduling.',
    fr: 'À Kirkland, deux mesures du tronc servent à déterminer si un certificat est nécessaire. Vérifiez les deux critères et les frais auprès de la Ville avant de fixer une date.',
  },
} as const;
