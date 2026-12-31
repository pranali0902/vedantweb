 "use client";
import Link from "next/link";
import Hero from "@/components/Hero";
 
import AnimatedOfferings from "@/components/AnimatedOfferings";

import Contact from "@/components/Contact";
import TrustSection from "@/components/TrustSection";
import ERPSection from "@/components/ERPSection";
import ProofInAction from "@/components/ProofInAction";
 

import {
  ArrowUpRight, Cloud, Database,
  Users, BriefcaseBusiness, Settings, ShieldCheck
} from "lucide-react";

const services = [
  {
    id: "tally",
    name: "Tally Solutions",
    description: "Accounting, inventory, GST and business management solutions.",
    icon: Database,
  },
  {
    id: "zoho",
    name: "Zoho Solutions",
    description: "Connected business applications for smarter workflows.",
    icon: BriefcaseBusiness,
  },
  {
    id: "cloud",
    name: "Cloud Services",
    description: "Secure and accessible cloud infrastructure for businesses.",
    icon: Cloud,
  },
  {
    id: "crm",
    name: "Udaan CRM",
    description: "Improve customer relationships and sales productivity.",
    icon: Users,
  },
  {
    id: "hrms",
    name: "HRMS",
    description: "Manage workforce processes and employee operations.",
    icon: Users,
  },
  {
    id: "sap",
    name: "SAP Business One",
    description: "Integrated ERP solutions for growing businesses.",
    icon: ShieldCheck,
  },
];

const reasons = [
  "Business-focused technology solutions",
  "Software implementation and customization",
  "Dedicated support and training",
  "Long-term customer relationships",
];

export default function Home() {
  return (
    <>
      
   <section data-navbar-theme="dark">
  <Hero />
</section>
      <section className="intro-section section-padding">
        <div className="container intro-grid"> 
          <div>
            <h3 className="experience-heading">
        18+ Years of Excellence —
      </h3>
            <h4 className="business-heading">
        Leading the way in Business Solutions
      </h4>
           <h2 className="trust-headingthe">
          Who We <span>Are</span>
        </h2>
             

             <p className="large-copy">
              Vedant Soft Solutions Pvt. Ltd. was founded in 2010 and began its rapid growth in 2011. Backed by a strong sales and engineering team, we deliver certified business software, accounting platforms, HRMS, CRM, and cloud infrastructure to 5,490+ clients across India and 10 countries. At Vedantsoft, we prioritize business ethics over profit making — helping every customer exploit the full power of Tally, Zoho, SAP, and Cloud in the most cost-effective manner.
            </p>
            <Link href="/who-we-are" className="text-link">
              Get to know us <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="intro-video-container">
      <video
        className="intro-video"
        autoPlay
        muted
        loop
        playsInline
        controls
      >
        <source src="/about.mp4" type="video/mp4" />
        Your browser does not support video.
      </video>
    </div>
        </div>
       
      
      </section>
      <section data-navbar-theme="light">
      <AnimatedOfferings />
      </section>

       <section data-navbar-theme="light">
      <TrustSection />
      </section>
<section data-navbar-theme="dark">
  <ERPSection />
</section>
      
<ProofInAction />
<section data-navbar-theme="dark">
<Contact />
 </section>
     
    </>
  );
}
