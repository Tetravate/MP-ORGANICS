import SeoHead from '../components/common/SeoHead';
import Hero from '../components/home/Hero';
import FeaturedProducts from '../components/home/FeaturedProducts';
import Achievements from '../components/home/Achievements';
import AboutPreview from '../components/home/AboutPreview';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import VideoSection from '../components/videos/VideoSection';
import ContactCTA from '../components/home/ContactCTA';
import {
  getAchievements,
  getCompanyInfo,
  getHomepageContent,
  getTestimonials,
} from '../services/contentService';
import { getFeaturedProducts } from '../services/productService';
import { useLanguage } from '../context/LanguageContext';
import {
  localizeAchievements,
  localizeHomepage,
  localizeProducts,
  localizeTestimonials,
} from '../i18n/localize';

export default function Home() {
  const { lang } = useLanguage();
  const homepage = localizeHomepage(getHomepageContent(), lang);
  const company = getCompanyInfo();
  const achievements = localizeAchievements(getAchievements(), lang);
  const testimonials = localizeTestimonials(getTestimonials(), lang);
  const featuredProducts = localizeProducts(getFeaturedProducts().slice(0, 3), lang);

  return (
    <>
      <SeoHead
        title={`${company.companyName} — Agricultural & Organic Products | Theni, Madathukulam & Udumalaipet`}
        description={homepage.hero.description || company.introduction}
        image={homepage.hero.image}
      />

      <Hero hero={homepage.hero} />
      <FeaturedProducts section={homepage.featuredSection} products={featuredProducts} />
      <Achievements data={achievements} />
      <AboutPreview introSection={homepage.introSection} />
      <WhyChooseUs data={homepage.whyChooseUs} />
      <Testimonials data={testimonials} />
      <VideoSection />
      <ContactCTA data={homepage.contactCta} />
    </>
  );
}
