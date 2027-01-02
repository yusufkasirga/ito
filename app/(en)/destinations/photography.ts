import { destinationPhotoPaths } from '@/lib/destinationPhotos';
import { destFocus } from '@/lib/imageFocus';
import { getDestination } from '@/app/(en)/destinations/destinationData';

const scenes: Record<string, string> = {
  istanbul: 'Süleymaniye Mosque and the Istanbul skyline at sunset',
  cappadocia: 'Rock formations in the valleys of Cappadocia',
  antalya: 'Kaleiçi harbour in Antalya',
  bodrum: 'A sailboat in Bodrum harbour, with the castle beyond',
  fethiye: 'The Blue Lagoon at Ölüdeniz, near Fethiye',
  izmir: 'The waterfront promenade in Izmir',
  pamukkale: 'The white travertine terraces of Pamukkale',
  ephesus: 'The façade of the Library of Celsus at Ephesus',
  bursa: 'Bursa and the mountains beyond',
  ankara: 'The Ankara cityscape',
  trabzon: 'Uzungöl lake in Trabzon province',
  konya: 'The turquoise dome of the Mevlana Museum in Konya',
  mardin: 'Historic stone architecture in Mardin',
  gaziantep: 'Kurtuluş Mosque in Gaziantep',
  sanliurfa: 'A mosque courtyard in Şanlıurfa',
  canakkale: 'The Çanakkale Bridge across the Dardanelles',
  marmaris: 'The wooded coastline of Marmaris',
  alanya: 'Alanya harbour and the Red Tower',
  kas: 'Wooded hills and houses around Kaş Bay',
  safranbolu: 'Ottoman-era timber houses in Safranbolu',
  ayvalik: 'The town and bay of Ayvalık',
  datca: 'A boat off the Datça coast',
  side: 'Ancient stone columns at Side',
  dalyan: 'Lycian rock tombs in Dalyan',
  kusadasi: 'The Kuşadası waterfront at dusk',
  edirne: 'The Selimiye Mosque in Edirne',
  bozcaada: 'The castle and harbour on Bozcaada',
  van: 'Akdamar Island and its church on Lake Van',
  sirince: 'Ottoman-era houses in Şirince',
  amasya: 'The river and hillside in Amasya',
  rize: 'Ayder Plateau in the Rize highlands',
  bergama: 'The ancient ruins of Pergamon in Bergama',
  olympos: 'Olympos Beach and Tahtalı Mountain',
  kayseri: 'Mount Erciyes and the ski lifts above Kayseri',
  mersin: 'The sea castle at Kızkalesi, Mersin',
  sivas: 'Gök Medrese and its twin minarets in Sivas',
  kastamonu: 'Nasrullah Mosque and its square in Kastamonu, from the air',
  bolu: 'The timber guesthouse on Gölcük lake in Bolu, from the air',
  isparta: 'The Eğirdir peninsula in Lake Eğirdir, Isparta',
  corum: 'The Lion Gate at Hattusa, Çorum',
  aksaray: 'The Ihlara canyon seen from its rim, Aksaray',
  nigde: 'Mount Demirkazık in the Aladağlar, Niğde',
  samsun: 'A boat between the cliffs of Şahinkaya Canyon, Samsun',
};

// These photos give regional context while a local image is sourced.
const regionalScenes: Record<string, string> = {
  kars: 'van',
  kalkan: 'kas',
  gocek: 'fethiye',
  assos: 'bozcaada',
  sinop: 'amasya',
  artvin: 'rize',
  erzurum: 'van',
  nemrut: 'sanliurfa',
  foca: 'izmir',
  akyaka: 'marmaris',
  patara: 'dalyan',
  gokceada: 'bozcaada',
  didim: 'kusadasi',
  afyon: 'pamukkale',
  eskisehir: 'ankara',
  hatay: 'alanya',
  adana: 'alanya',
  diyarbakir: 'mardin',
  bitlis: 'van',
  goreme: 'cappadocia',
  sumela: 'trabzon',
  uludag: 'bursa',
  kekova: 'kas',
  cunda: 'ayvalik',
  cirali: 'olympos',
};

export function destinationPhoto(slug: string) {
  if (slug === 'uchisar') {
    return {
      src: '/images/home/uchisar-guide.webp',
      alt: 'Uçhisar village and its rock castle',
      position: '50% 50%',
      regional: false,
      sourcePlace: undefined,
    };
  }

  const photoSlug = regionalScenes[slug] ?? (slug === 'oludeniz' ? 'fethiye' : slug);
  const src = `/images/dest/${photoSlug}.jpg`;
  if (!destinationPhotoPaths.has(src)) return undefined;

  return {
    src,
    alt: scenes[photoSlug],
    position: destFocus(photoSlug),
    regional: Boolean(regionalScenes[slug]),
    sourcePlace: regionalScenes[slug] ? getDestination(photoSlug)?.name : undefined,
  };
}
