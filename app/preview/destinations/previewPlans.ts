// Copied from the city-pages work until its `plans` field reaches this branch.
export type CityPlan = { days: number; title: string; summary: string; todo: string[]; eat: string[] };

export const previewPlans: Record<string, CityPlan[]> = {
  kayseri: [
    {
      days: 1,
      title: 'Kayseri in a day',
      summary: 'For a stopover before or after Cappadocia: the Bronze Age site in the morning, the Seljuk centre in the afternoon.',
      todo: [
        'Drive 20 km out to Kültepe while it is cool and walk the excavated trading quarter.',
        'Return to the castle and see the Kültepe tablets in the Kayseri Archaeology Museum.',
        'Walk to the Hunat Hatun Complex, then through the covered bazaars beside the castle.',
        'Finish at the Güpgüpoğlu Mansion for the inside of an old Kayseri house.',
      ],
      eat: [
        'Kayseri mantı for lunch: tiny meat dumplings with yoghurt, a registered geographical indication since 2009.',
        'Pastırma from a bazaar shop, sliced to order. Kayseri pastırması has been a protected name in Türkiye since 2002.',
      ],
    },
    {
      days: 3,
      title: 'Three days: city, valleys and the mountain',
      summary: 'Adds the quiet southern edge of Cappadocia and a day on Erciyes, on skis in winter or on foot in summer.',
      todo: [
        'Day 1: Kültepe, the archaeology museum, Hunat Hatun and the bazaars, as in the one-day plan.',
        'Day 2: Soğanlı Valley in Yeşilhisar for the eight open rock churches, with the Sultan Marshes plain on the way back through Develi.',
        'Day 3: Mount Erciyes from the Tekir or Hacılar gate, then an easy late afternoon among the stone houses of Talas.',
      ],
      eat: [
        'Yağlama, layers of thin flatbread with minced meat and yoghurt, shared from the middle of the table.',
        'Sucuk and pastırma with eggs at breakfast.',
        'Mantı again, this time comparing it with the first.',
      ],
    },
    {
      days: 7,
      title: 'A week: Kayseri and Cappadocia together',
      summary: 'Kayseri alone does not need seven days, so this plan uses it as the start and end of a Central Anatolia week.',
      todo: [
        'Days 1 and 2: Kayseri city, Kültepe, and Koramaz Valley with Ağırnas, the birthplace of the architect Sinan.',
        'Day 3: Erciyes, or in summer Yahyalı and the Kapuzbaşı waterfalls.',
        'Day 4: Soğanlı Valley on the way west, sleeping in Cappadocia.',
        'Days 5 and 6: Cappadocia, with two possible mornings for a balloon flight.',
        'Day 7: Back to Kayseri Airport, about 65 to 70 minutes from Göreme.',
      ],
      eat: [
        'Mantı, pastırma, sucuk and yağlama in Kayseri.',
        'Buy vacuum-packed pastırma in the bazaar on the last morning to take home.',
      ],
    },
  ],
};
