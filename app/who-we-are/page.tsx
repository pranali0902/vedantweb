 "use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Contact from "@/components/Contact";
import CTA from "@/components/CTA";
import "./who-we-are.css";
import SectionNavbar, {
  NavItem,
} from "@/components/sectionnav";
const tallyNavItems: NavItem[] = [
  { label: "Our Story", id: "who-we-are" },
  { label: "Mission", id: "mission" },
   
];

export default function WhoWeAre() {
  const pathname = usePathname();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [pathname]);

  // तुझा बाकी return code इथे तसाच ठेव

  return (
    <>
      {/* ABOUT BOX ANIMATION */}
{loading && (
  <div className="about-transition">
    <div className="about-box about-box-blue"></div>
    <div className="about-box about-box-cyan"></div>
    <div className="about-box about-box-pink"></div>
  </div>
)}

      <div className="who-we-are-page">
         

{/* HERO SECTION */}

      <section className="tss-hero">
        <div className="tss-hero-dots" />

        <div className="tss-hero-content">
          <p className="tss-breadcrumb">
            HOME / ABOUT US
          </p>

          <h1>
             Who We
            <br />
            <span>Are</span>
          </h1>

          <h3>
            Empowering Businesses Through Technology.
          </h3>

          <p className="tss-hero-description">
           Delivering innovative IT solutions and
      technology services for growing businesses.
          </p>

          <div className="tss-hero-actions">
            <a href="##who-we-are">
              Discover Our Journey →
            </a>
          </div>
        </div>
      </section>


        {/* SEARCHBAR */}
        {!loading && (
          <div className="about-searchbar">
            {/* Add your existing Searchbar JSX here */}
             {!loading && (
              <SectionNavbar items={tallyNavItems} />
            )}
          </div>
        )}

        {/* ABOUT INTRO */}
        <section 
        id="who-we-are"
        className="section-padding who-intro">
          <div className="container intro-grid">

            <div className="who-image-wrapper">
              <img
                src="/story.jpg"
                alt="Vedant Soft"
                className="section-logo"
              />
            </div>

            <div className="who-content">
              <span className="eyebrow1">WHO WE ARE</span>

              <p className="large-copy">
                Vedant Soft Pvt. Ltd. is acknowledged organization
                highly engaged in providing quality IT Solutions
                which comprises numerous types of softwares.
                We are Tally Certified Partners for sales and
                solution for more than 13 years, Plus we provide
                sales and solutions for SAP, ZOHO, HRMS and many more.
              </p>

              <p className="large-copy">
                We bring in professional experience of over two
                decades to solve management challenges in financial
                services industry, lead business units to higher
                toplines, improve supplier eco-system and embed
                operation excellence.
              </p>

              <p className="large-copy">
                Vedant Soft started its journey in the year 2011
                by our Director Mr. Yuvraj Marathe. And over a
                Decade of experience our Company believes in
                continuous innovation and sincere quality pursuits.

                Our team has comprehensive market experience and
                vast pool of information on many programming,
                software and hardware topics.
              </p>
            </div>

          </div>
        </section>

        {/* MISSION VISION VALUES */}
        <section 
        id="mission"
        className="soft-section section-padding" >
          <div className="container three-grid">

            <article className="info-card">
              <span className="eyebrow">MISSION</span>
              <h2>Make technology useful.</h2>
              <p>
                Deliver reliable services and technology
                that help businesses improve and grow.
              </p>
            </article>

            <article className="info-card">
              <span className="eyebrow">VISION</span>
              <h2>Build better experiences.</h2>
              <p>
                Create hassle-free IT solutions and services
                that make business operations simpler.
              </p>
            </article>

            <article className="info-card" id="values">
              <span className="eyebrow">VALUES</span>
              <h2>Put people first.</h2>
              <p>
                Prioritize business ethics, genuine value,
                responsiveness and lasting partnerships.
              </p>
            </article>

          </div>
        </section>

<Contact />
      </div>
    </>
  );
}