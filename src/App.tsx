import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import About from "./components/About";
import ProjectsPortfolio from "./components/ProjectsPortfolio";
import RealEstateSection from "./components/RealEstateSection";
import ServiceArea from "./components/ServiceArea";
import FeedbackSection from "./components/FeedbackSection";
import EstimateSection from "./components/EstimateSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F5] text-[#252B32]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyChooseUs />
        <About />
        <ProjectsPortfolio />
        <RealEstateSection />
        <ServiceArea />
        <FeedbackSection />
        <EstimateSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;