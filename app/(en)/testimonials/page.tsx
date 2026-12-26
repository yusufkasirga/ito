import TestimonialsView from '@/app/(en)/components/page/TestimonialsView';

export default function TestimonialsPage() {
  return <TestimonialsView locale="en" copy={{
    eyebrow: 'Client stories',
    title: <>What our clients <em>say.</em></>,
    lede: 'Feedback from past projects. Our current service and scope are described on the private trip planning page.',
    listLabel: 'Client feedback',
    quotes: [
      { name: 'Luke W.', context: 'Business advisory · Australia', text: 'Dear Itinerary of Turkiye — thank you for helping make my business trip such a success, resulting in several positive deals. You all deserve much greater recognition and success.' },
      { name: 'Alan G.', context: 'Real estate · United States', text: 'I only wish I had known about Itinerary of Turkiye earlier. Thanks to their guidance and local expertise, I was able to secure a great real estate deal that would not have been possible without their assistance.' },
      { name: 'Pawan K.', context: 'Investment advisory · India', text: 'Investing in Türkiye can be challenging without the guidance of trustworthy local experts. Itinerary of Türkiye helped me tremendously throughout the process.' },
    ],
    cta: {
      title: <>Planning a trip <em>of your own?</em></>,
      text: 'Tell us your dates and what you would like to make time for.',
      href: '/#contact',
      action: 'Start your own journey',
    },
  }} />;
}
