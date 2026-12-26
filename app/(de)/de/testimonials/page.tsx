import TestimonialsView from '@/app/(en)/components/page/TestimonialsView';

export default function TestimonialsPage() {
  return <TestimonialsView locale="de" copy={{
    eyebrow: 'Kundenstimmen',
    title: <>Was unsere Kunden <em>sagen.</em></>,
    lede: 'Rückmeldungen aus früheren Projekten. Unser aktuelles Angebot beschreiben wir auf der Seite zu unseren Leistungen. (Übersetzte Kundenstimmen; Originale auf Englisch.)',
    listLabel: 'Kundenstimmen',
    quotes: [
      { name: 'Luke W.', context: 'Business-Beratung · Australien', text: 'Liebes Team von Itinerary of Türkiye — danke, dass ihr meine Geschäftsreise zu einem solchen Erfolg gemacht habt, mit mehreren positiven Abschlüssen. Ihr verdient weit mehr Anerkennung und Erfolg.' },
      { name: 'Alan G.', context: 'Immobilien · USA', text: 'Ich wünschte, ich hätte Itinerary of Türkiye früher gekannt. Dank ihrer Beratung und lokalen Expertise konnte ich einen hervorragenden Immobilienabschluss erzielen und viele Fehler vermeiden. Ich empfehle sie gerne weiter.' },
      { name: 'Pawan K.', context: 'Investment-Beratung · Indien', text: 'In der Türkei zu investieren kann ohne vertrauenswürdige lokale Experten herausfordernd sein. Itinerary of Türkiye hat mir enorm geholfen — ihr lokales Wissen, ihre Professionalität und verlässliche Unterstützung gaben mir Sicherheit für fundierte Entscheidungen.' },
    ],
    cta: {
      title: <>Planen Sie <em>Ihre eigene Reise?</em></>,
      text: 'Nennen Sie uns Ihre Reisezeit und was Ihnen wichtig ist.',
      href: '/de#contact',
      action: 'Beratung anfragen',
    },
  }} />;
}
