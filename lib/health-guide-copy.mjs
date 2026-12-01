// Older health manuscripts name services which ITO has paused. Preserve the
// original manuscript and present only its educational material.
const sentences = new Intl.Segmenter('en', { granularity: 'sentence' });
const ito = /\b(?:itinerary of t[üu]rkiye|ito|our (?:team|founders|medical|health|advisory|local contact)|we|us)\b/i;
const healthOffer = /(?:\/services\/medical-tourism|\b(?:client-paid|flat[- ]fee|provider commissions?|clinic commissions?|referral commissions?|appointments? (?:for you|on your behalf)|we (?:(?:can|will|also|then) )?(?:arrange|shortlist|coordinate|book|verify|handle|manage|inspect|support|source|size the vehicle|outline next steps)|contact (?:us|ito|itinerary)|with our two founders|our (?:advisory|coordination|medical (?:travel|tourism)|practical support|local contact)|our team confirms|(?:ito|itinerary of t[üu]rkiye) (?:helps?|offers?|arranges?|shortlists?|coordinates?|books?|verifies?|handles?|manages?|supports?|reviews terms)|ito['’]s (?:local (?:contact|team)|vetted interpreter network))\b)/i;
const salesDisclosure = /\b(?:paid by our clients|independent of provider commissions|our independent advisory)\b/i;
const commercialHeading = /\b(?:ito|itinerary of t[üu]rkiye|our founders)\b.*\b(?:coordinate|advisory|shortlist|verify|support|check|help|organize|arrange|audit|select|organise|plan|offers?|commission|service|fee)\w*/i;
const healthLabel = 'Practical health travel information for visitors to Türkiye.';

function hasHealthOffer(text) {
  const plain = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  return (ito.test(plain) && healthOffer.test(text)) || commercialHeading.test(plain) || salesDisclosure.test(plain);
}

export function removePaidHealthOffers(text) {
  if (!hasHealthOffer(text)) return text;
  return [...sentences.segment(text)]
    .filter(part => !hasHealthOffer(part.segment))
    .map(part => part.segment)
    .join('')
    .trim();
}

export function healthGuideDescription(text) {
  return removePaidHealthOffers(text) || healthLabel;
}

export function healthGuideFaq(faq) {
  return faq.filter(item => !hasHealthOffer(item.q) && !hasHealthOffer(item.a));
}

export function healthGuideBlocks(blocks) {
  const result = [];
  let skippedHeading = 0;
  for (const block of blocks) {
    const level = block.type === 'h2' ? 2 : block.type === 'h3' ? 3 : 0;
    if (skippedHeading && (!level || level > skippedHeading)) continue;
    if (level) skippedHeading = 0;

    if ('text' in block) {
      if (level && hasHealthOffer(block.text)) {
        skippedHeading = level;
        continue;
      }
      const text = removePaidHealthOffers(block.text);
      if (text) result.push({ ...block, text });
    } else if (block.type === 'ul' || block.type === 'ol') {
      const items = block.items.map(removePaidHealthOffers).filter(Boolean);
      if (items.length) result.push({ ...block, items });
    } else if (block.type === 'table') {
      if (block.head.some(hasHealthOffer)) continue;
      const rows = block.rows.filter(row => !row.some(hasHealthOffer));
      if (rows.length) result.push({ ...block, rows });
    } else {
      result.push(block);
    }
  }
  return result;
}
