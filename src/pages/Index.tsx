import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TestsSection from '@/components/TestsSection';
import BooksSection from '@/components/BooksSection';
import ArticlesSection from '@/components/ArticlesSection';
import AISection from '@/components/AISection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <Hero />
      <TestsSection />
      <BooksSection />
      <ArticlesSection />
      <AISection />
      <Footer />
    </div>
  );
};

export default Index;
