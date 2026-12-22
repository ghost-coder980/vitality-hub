import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import Testimonials from "@/components/Testimonials";
import DietHub from "@/components/DietHub";
import ExerciseLibrary from "@/components/ExerciseLibrary";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ProductGrid />
      <Testimonials />
      <DietHub />
      <ExerciseLibrary />
      <Footer />
    </div>
  );
};

export default Index;
