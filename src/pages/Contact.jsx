import SeoHead from '../components/common/SeoHead';
import ContactForm from '../components/contact/ContactForm';
import ContactInformation from '../components/contact/ContactInformation';
import { getContactInfo } from '../services/contentService';

export default function Contact() {
  const contact = getContactInfo();

  return (
    <>
      <SeoHead
        title="Contact Us"
        description={
          contact.introduction ||
          'Contact MP Organics by phone, WhatsApp, or through our online enquiry form.'
        }
      />

      <section className="border-b border-[#234B2C]/10 bg-[#FAF8F0] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#234B2C] sm:text-5xl">
            Contact Us
          </h1>
          {contact.introduction ? (
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#252A24]/80 sm:text-lg">
              {contact.introduction}
            </p>
          ) : null}
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            <div className="lg:col-span-5">
              <ContactInformation contact={contact} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
