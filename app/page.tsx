import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import CategoriesSection from '@/components/CategoriesSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { categories } from '@/lib/products';
import CustomerReviews from '@/components/CustomersReview';
import YAKTradingChatbot from '@/components/Chatbot';

export default function Home() {

  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <YAKTradingChatbot />
      <WhyChooseUs />
      <CategoriesSection categories={categories} />
      <CustomerReviews />
      <ContactSection />
      <Footer />
    </main>
  );
}
