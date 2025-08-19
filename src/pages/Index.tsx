import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Directorate from "@/components/Directorate";
import MediaCenter from "@/components/MediaCenter";
import Projects from "@/components/Projects";
import Tenders from "@/components/Tenders";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import News from "@/components/News";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Stats />
      <Services />
      <Directorate />
      <MediaCenter />
      <Projects />
      <Tenders />
      <News />
      <Footer />
    </div>
  );
};

export default Index;
