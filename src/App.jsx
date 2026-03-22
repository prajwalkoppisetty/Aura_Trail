import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CollectionCarousel from './components/CollectionCarousel';
import Products from './components/Products';
import ExploreMens from './components/ExploreMens';
import Story from './components/Story';
import VideoSection from './components/VideoSection';
import Testimonials from './components/Testimonials';
import Community from './components/Community';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans antialiased bg-background text-text overflow-x-hidden w-full">
      <Navbar />
      <main>
        <Hero />
        <Products />
        <ExploreMens />
        <CollectionCarousel />
        <Testimonials />
        <Story />
        <VideoSection />
        <Community />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
