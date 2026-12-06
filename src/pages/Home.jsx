import SeoHead from '../components/common/SeoHead';
import Hero from '../components/home/Hero';
import FeaturedProducts from '../components/home/FeaturedProducts';
import AboutPreview from '../components/home/AboutPreview';
import WhyChooseUs from '../components/home/WhyChooseUs';
import VideoSection from '../components/videos/VideoSection';
import ContactCTA from '../components/home/ContactCTA';
import { getCompanyInfo, getHomepageContent } from '../services/contentService';
import { getFeaturedProducts } from '../services/productService';

export default function Home() {
  const homepage = getHomepageContent();
  const company = getCompanyInfo();
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <SeoHead
        title={`${company.companyName} — Natural & Organic Products`}
        description={homepage.hero.description || company.introduction}
        image={homepage.hero.image}
      />

      <Hero hero={homepage.hero} />
      <FeaturedProducts section={homepage.featuredSection} products={featuredProducts} />
      <AboutPreview introSection={homepage.introSection} />
      <WhyChooseUs data={homepage.whyChooseUs} />
      <VideoSection />
      <ContactCTA data={homepage.contactCta} />
    </>
  );
}
