import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CommunityResources from "@/components/Communityresources";
import HowItWorks from "@/components/Howitworks";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Testimonials />
        <HowItWorks />
        <FAQ />
        <CommunityResources />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
