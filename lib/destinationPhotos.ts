/** Local destination photographs stored in public/images/dest. */
export const cityPhotoSlugs = [
  'cappadocia', 'istanbul', 'antalya', 'gaziantep', 'sanliurfa', 'canakkale',
  'pamukkale', 'safranbolu', 'marmaris', 'bozcaada', 'kusadasi', 'trabzon',
  'ephesus', 'fethiye', 'alanya', 'bergama', 'ayvalik', 'bodrum', 'ankara',
  'mardin', 'edirne', 'dalyan', 'sirince', 'olympos', 'amasya', 'datca',
  'konya', 'bursa', 'izmir', 'rize', 'side', 'kas', 'van',
  'kayseri', 'mersin', 'sivas', 'samsun', 'kastamonu', 'bolu', 'isparta', 'corum', 'aksaray', 'nigde',
] as const;

export const destinationPhotoPaths = new Set<string>(cityPhotoSlugs.map((slug) => `/images/dest/${slug}.jpg`));
