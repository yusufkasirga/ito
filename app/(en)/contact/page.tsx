import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import Icon from '@/app/(en)/components/Icon';
import LeadForm from '@/app/(en)/components/LeadForm';
import PageShell, { PageArrow, pageStyles as s } from '@/app/(en)/components/page/PageShell';
import { PageHero } from '@/app/(en)/components/page/PageBlocks';
import { whatsAppUrl, WHATSAPP_E164_NUMBER } from '@/lib/config';

export default function ContactPage() {
  const raw = WHATSAPP_E164_NUMBER || '+905539981836';
  const digits = raw.replace(/\D/g, '');
  const phone = digits.length === 12
    ? `+${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8, 10)} ${digits.slice(10)}`
    : raw;

  return (
    <PageShell>
      <PageHero
        eyebrow="Get in touch"
        title={<>Let’s plan <em>your Türkiye.</em></>}
        lede="Tell us about your private trip to Türkiye or ask a general question. For private trip planning, we agree the scope and the fixed fee for the service level you choose in writing before paid work begins."
      />
      <div className={`${s.wrap} ${s.contactGrid}`}>
        <section aria-labelledby="contact-direct-title">
          <h2 id="contact-direct-title" style={{ marginBottom: 20 }}>Reach us directly</h2>
          <ul className={s.channels}>
            <li>
              <a href={whatsAppUrl('Hello Itinerary of Türkiye, I have a question about planning a trip.')} target="_blank" rel="noopener noreferrer" data-wa-source="contact_page">
                <Icon name="whatsapp" size={22} />
                <span><strong>WhatsApp</strong><span>Send a short message about your plans</span></span>
                <PageArrow />
              </a>
            </li>
            <li>
              <a href="mailto:itineraryofturkiye@gmail.com">
                <Icon name="message" size={22} />
                <span><strong>Email</strong><span>itineraryofturkiye@gmail.com</span></span>
                <PageArrow />
              </a>
            </li>
            <li>
              <a href={`tel:+${digits}`}>
                <Icon name="plane" size={22} />
                <span><strong>Phone</strong><span>{phone}</span></span>
                <PageArrow />
              </a>
            </li>
          </ul>
          <p className={s.small} style={{ marginTop: 16 }}>
            <Icon name="lock" size={13} style={{ marginRight: 6, verticalAlign: -2 }} />
            Please leave medical reports, photos, passports and payment details out of your first message.
          </p>
          <EditorialPhoto className={s.contactPhoto} src="/images/dest/bodrum.jpg" alt="A sailboat on the water below Bodrum Castle" caption="Bodrum harbour" sizes="(max-width: 860px) calc(100vw - 56px), 40vw" />
        </section>

        <section className={s.formPanel} aria-labelledby="contact-form-title">
          <h2 id="contact-form-title">Or send us the essentials</h2>
          <p className={s.small}>Your message starts a conversation. It does not commit you to anything.</p>
          <LeadForm appearance="light" />
        </section>
      </div>
    </PageShell>
  );
}
