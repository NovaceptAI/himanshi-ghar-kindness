import React from 'react';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MedicalAssistance from "@/components/MedicalAssistance";

const MedicalAssistancePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-green-50">
      <Header />
      <MedicalAssistance />
      <Footer />
    </div>
  );
};

export default MedicalAssistancePage;
