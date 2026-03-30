import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactHeroBanner from "@/components/contact/ContactHeroBanner";
import ContactInfoStrip from "@/components/contact/ContactInfoStrip";
import ContactMainSection from "@/components/contact/ContactMainSection";
import ContactMapSection from "@/components/contact/ContactMapSection";
import ContactCTABanner from "@/components/contact/ContactCTABanner";

export const metadata: Metadata = {
  title: "Contact Us | AutoFix Pro Car Repair",
  description: "Get in touch with AutoFix Pro. Call us, email us, or visit our workshop at 3205 NW 5th Ave, Miami, FL 33127, United States. Professional car maintenance services.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#110E10] min-h-screen font-sans text-white">
      
      {/* 1. Header / Navigation */}
      <Navbar />

      {/* 2. Hero Banner */}
      <ContactHeroBanner 
        title="Contact" 
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" }
        ]} 
      />

      {/* 3. Info Strip (Phone, Mail, Map) */}
      <ContactInfoStrip />

      {/* 4. Main Section (Info Panel + Form) */}
      <ContactMainSection />

      {/* 5. Map Section */}
      <ContactMapSection />

      {/* 6. CTA Banner */}
      <ContactCTABanner />

      {/* 7. Footer */}
      <Footer />

    </div>
  );
}
