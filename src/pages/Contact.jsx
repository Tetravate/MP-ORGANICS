import SeoHead from '../components/common/SeoHead';
import ContactForm from '../components/contact/ContactForm';
import ContactInformation from '../components/contact/ContactInformation';
import { getContactInfo } from '../services/contentService';
import { useLanguage } from '../context/LanguageContext';
import { localizeContact } from '../i18n/localize';

export default function Contact() {
  const { lang, t } = useLanguage();
  const contact = localizeContact(getContactInfo(), lang);

  return (
    <>
      <SeoHead
        title="Contact Us"
        description={
          contact.introduction ||
          'Contact MP Organics by phone, WhatsApp, or through our online enquiry form.'
        }
      />

      <section className="page-header-padding border-b border-[#224229]/12 bg-[#F8F4E3]">
        <div className="site-container">
          <h1 className="heading-page font-bold text-[#224229]">
            {t('contact.title')}
          </h1>
          {contact.introduction ? (
            <p className="text-lead mt-3 max-w-2xl text-[#252A24]/80">
              {contact.introduction}
            </p>
          ) : null}
        </div>
      </section>

      <section className="section-padding">
        <div className="site-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <ContactForm />
            </div>
            <div className="min-w-0 lg:col-span-5">
              <ContactInformation contact={contact} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
