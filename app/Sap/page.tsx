 
"use client";

import { useEffect, useState } from "react";
import "./sap.css";

export default function SAPBusinessOne() {
  const [loading, setLoading] = useState(true);

  // PAGE OPEN LOADER
  useEffect(() => {
    setLoading(true);

    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="sap-page">

      {/* OPENING LOADER */}
      {loading && (
        <div className="cloud-transition">
          <div className="cloud-box cloud-box-blue"></div>
          <div className="cloud-box cloud-box-cyan"></div>
          <div className="cloud-box cloud-box-pink"></div>
        </div>
      )}

      {!loading && (
        <>

          

          {/* HERO SECTION */}

      <section className="tss-hero">
        <div className="tss-hero-dots" />

        <div className="tss-hero-content">
          <p className="tss-breadcrumb">
              HOME / PRODUCTS / SAP BUSINESS ONE
          </p>

          <h1>
           SAP 
            <br />
            <span>Business One.</span>
          </h1>

          <h3>
             Intelligent ERP Solution for Growing Businesses
          </h3>

          <p className="tss-hero-description">
             Manage your entire business with a powerful,
                affordable and integrated ERP solution.
                Simplify operations, improve productivity
                and make smarter business decisions.
          </p>

          <div className="tss-hero-actions">
            <a href="#sap-introduction">
              Explore Solutions →
            </a>
          </div>
        </div>
      </section>


          {/* WHAT IS SAP BUSINESS ONE SECTION */}
          <section
            id="sap-introduction"
            className="product-features2"
          >

            <div className="container1">

              <div className="server-headingp">

                <h2>What is SAP Business One?</h2>

                <p>
                  World’s #1 ERP for Fast-Growing Enterprises
                </p>

                <p>
                  The affordable ERP solution helps manage
                  small businesses – from accounting and
                  financials, purchasing, inventory, sales
                  and customer relationships to reporting
                  and analytics.
                </p>

              </div>

              <div className="sap-images">

                <div className="sapfirst-img">
                  <img
                    src="/sap2.webp"
                    alt="SAP Business One"
                  />
                </div>

                <div className="sap-img">
                  <img
                    src="/sap3.png"
                    alt="SAP Business One ERP"
                  />
                </div>

                <div className="sap-img">
                  <img
                    src="/sap4.png"
                    alt="SAP Business One Dashboard"
                  />
                </div>

              </div>

            </div>
          </section>

        </>
      )}

    </main>
  );
}
