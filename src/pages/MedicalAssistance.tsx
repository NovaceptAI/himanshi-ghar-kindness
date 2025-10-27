import React from 'react';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MedicalAssistanceComponent from "@/components/MedicalAssistance";

const MedicalAssistancePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-green-50">
      <Header />
      <MedicalAssistanceComponent />
      <Footer />
    </div>
  );
};

export default MedicalAssistancePage;
