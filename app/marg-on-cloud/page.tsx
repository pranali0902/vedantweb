 
"use client";

import { useEffect, useState } from "react";
import SectionNavbar, {
  NavItem,
} from "@/components/sectionnav";

import "./margoncloud.css";
import MyContact1 from "@/app/mycontact1/page";

const margNavItems: NavItem[] = [
   
  { label: "Overview", id: "marg-overview" },
  { label: "Features", id: "marg-images" },
  { label: "Enquiry", id: "enquiryprime" },
];

export default function MargOnCloud() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="marg-cloud-page">

      {/* PAGE OPENING BOX ANIMATION */}
      {loading && (
        <div className="marg-transition">
          <div className="marg-box marg-box-blue"></div>
          <div className="marg-box marg-box-cyan"></div>
          <div className="marg-box marg-box-pink"></div>
        </div>
      )}

      {!loading && (
        <>

          
          {/* HERO SECTION */}

      <section className="tss-hero">
        <div className="tss-hero-dots" />

        <div className="tss-hero-content">
          <p className="tss-breadcrumb">
             SMART BUSINESS SOLUTION
          </p>

          <h1>
             MARG ON
            <br />
            <span>CLOUD.</span>
          </h1>

          <h3>
             Run Your Marg Application Anytime, Anywhere
          </h3>

          <p className="tss-hero-description">
             Access your Marg application securely from
                anywhere, anytime and on any device with
                reliable cloud technology.
          </p>

          <div className="tss-hero-actions">
            <a href="#marg-overview">
               Explore More →
            </a>
          </div>
        </div>
      </section>


          {/* SECTION NAVBAR */}
          <div className="marg-section-navbar">
            <SectionNavbar items={margNavItems} />
          </div>


          {/* OVERVIEW / HEADING SECTION */}
          <section
            className="marg-overview-section"
            id="marg-overview"
          >

            <div className="server-headingp">

              <p className="marg-small-heading">
                INTRODUCTION
              </p>

              <h2>
                Marg <span>On Cloud</span>
              </h2>
 

              <p className="marg-overview-text">
                Marg ERP on Cloud gives you complete control over branches, users, data and logs. Secure, reliable and always online.Marg on Cloud is an online version of Marg ERP software that lets businesses use billing, accounting, and stock tools over the internet from any device.
              </p>

              <h2 className="marg-anywhere-heading">
                Anywhere <span>|</span> Anytime <span>|</span> Any Device
              </h2>

            </div>

          </section>


          {/* SEPARATE IMAGE SECTION */}
          <section
            className="marg-images-section"
            id="marg-images"
          >

            <div className="marg-images-heading">
              <p>OUR SOLUTIONS</p>
              <h2>
                Explore Marg On Cloud <span>Features</span>
              </h2>
            </div>

            <div className="marg-images-container">

              <div className="backup-image">
                <img
                  src="/erp1.png"
                  alt="Marg Cloud"
                />
              </div>

              <div className="backup-image">
                <img
                  src="/erp2.png"
                  alt="Marg Cloud Features"
                />
              </div>

            </div>

          </section>
          {/* SECTION 4: ENQUIRY / CONTACT */}
                    
                          <section
                            id="enquiryprime"
                            className="tss-enquiry-section"
                          >
                            <MyContact1 />
                          </section>

        </>
      )}

    </main>
  );
}
