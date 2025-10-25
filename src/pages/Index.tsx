import Header from "@/components/Header";
import Hero from "@/components/Hero";
import NewsBulletin from "@/components/NewsBulletin";
import OurWork from "@/components/OurWork";
import Gallery from "@/components/Gallery";
import LearnLaw from "@/components/LearnLaw";
import CitizensDraft from "@/components/CitizensDraft";
import GetInvolved from "@/components/GetInvolved";
import Donate from "@/components/Donate";
import Footer from "@/components/Footer";
import FixedReportButton from "@/components/FixedReportButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <NewsBulletin />
      <OurWork />
      <Gallery />
      <LearnLaw />
      <CitizensDraft />
      <GetInvolved />
      <Donate />
      <Footer />
      <FixedReportButton />
    </div>
  );
};

export default Index;
