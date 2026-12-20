import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Facilities from "@/components/sections/Facilities";
import Programs from "@/components/sections/Programs";
import Trainers from "@/components/sections/Trainers";
import Membership from "@/components/sections/Membership";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import TrialForm from "@/components/sections/TrialForm";
import Contact from "@/components/sections/Contact";
import { TrialSelectionProvider } from "@/components/TrialSelection";

export default function Home() {
  return (
    <TrialSelectionProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <Facilities />
        <Programs />
        <Trainers />
        <Membership />
        <Gallery />
        <Testimonials />
        <Faq />
        <TrialForm />
        <Contact />
      </main>
      <Footer />
    </TrialSelectionProvider>
  );
}
