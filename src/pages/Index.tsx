import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ImpactCounter from "@/components/ImpactCounter";
import Stories from "@/components/Stories";
import LearnLaw from "@/components/LearnLaw";
import CitizensDraft from "@/components/CitizensDraft";
import OurWork from "@/components/OurWork";
import GetInvolved from "@/components/GetInvolved";
import Donate from "@/components/Donate";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <ImpactCounter />
      <Stories />
      <LearnLaw />
      <CitizensDraft />
      <OurWork />
      <GetInvolved />
      <Donate />
      <Footer />
    </div>
  );
};

export default Index;
