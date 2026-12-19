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

export default function Home() {
  const homepage = getHomepageContent();
  const company = getCompanyInfo();
  const achievements = getAchievements();
  const testimonials = getTestimonials();
  const featuredProducts = getFeaturedProducts().slice(0, 3);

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
