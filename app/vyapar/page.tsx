 
"use client";

import { useEffect, useState } from "react";
import "./vyapar.css";

export default function TallyServer() {
  const [loading, setLoading] = useState(true);

  // OPENING LOADER
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, []);

  // SCROLL ANIMATION
  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show-animation");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = document.querySelectorAll(
      ".server-row, .server-img, .server-img1"
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [loading]);

  return (
    <main className="tallyserver-page">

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

            <div className="tss-hero-dots"></div>

            <div className="tss-hero-content">

              <p className="tss-breadcrumb">
                HOME / PRODUCTS / SOURCEPRO ERP & VYAPAR
              </p>

              <h1>
                <span>SourceProERP & Vyapar</span>
              </h1>

              <h3>
                Client-Server Architecture
              </h3>

              <p className="tss-hero-description">
                Smart GST Billing, Accounting and Business
                Management Solutions designed to simplify
                your business operations, improve efficiency
                and manage your business with ease.
              </p>

              <div className="tss-hero-actions">
                <a href="#server-introduction">
                  Explore Solutions →
                </a>
              </div>

            </div>

          </section>


          {/* MAIN CONTENT */}
          <section
            className="product-features2"
            id="server-introduction"
          >

            <div className="container1">

              {/* INTRODUCTION */}
              <div className="server-headingp">

                <h2>Vyapar</h2>

                <h2>
                  Best GST Billing Software for Small Businesses in India
                </h2>

                <p>
                  Easy GST billing, manage tax compliance,
                  track payments, control inventory, and
                  simplify accounting with Vyapar billing
                  software for small businesses. Start your
                  free trial today.
                </p>

              </div>


              {/* KEY BENEFITS */}
              <div className="server-key" id="benefits">

                <div className="server-heading1">
                  <h2>
                    Features of GST Billing and Accounting Software
                  </h2>
                </div>


                {/* BENEFIT 1 */}
                <div className="server-row">

                  <div className="server-img1">
                    <img
                      src="/v1.webp"
                      alt="GST Billing Software"
                    />
                  </div>

                  <div className="server-p1">
                    <h3>
                      Create GST Bills for customers and share them online
                    </h3>

                    <p>
                      Vyapar billing software helps you set up
                      a professional brand identity with useful
                      GST billing features. You can use Vyapar
                      accounting and billing app to create
                      invoices. It helps you comply with Goods
                      and Service Tax law in India.
                    </p>
                  </div>

                </div>


                {/* BENEFIT 2 */}
                <div className="server-row">

                  <div className="server-img1">
                    <img
                      src="/v2.webp"
                      alt="Inventory Management"
                    />
                  </div>

                  <div className="server-p1">
                    <h3>
                      Manage Inventory seamlessly
                    </h3>

                    <p>
                      Vyapar brings the finest inventory
                      management software with incredibly
                      effective features. It helps improve
                      business performance. Using the Vyapar
                      app features like business reports, you
                      can track your business sales and
                      understand how effectively you have
                      managed your inventory.
                    </p>
                  </div>

                </div>


                {/* BENEFIT 3 */}
                <div className="server-row">

                  <div className="server-img1">
                    <img
                      src="/v3.webp"
                      alt="Payment Reminders"
                    />
                  </div>

                  <div className="server-p1">
                    <h3>
                      Send Payment Reminders to Recover Dues
                    </h3>

                    <p>
                      Vyapar accounting and billing software
                      help SMEs ensure timely payments and
                      maintain cash flow. Vyapar helps you
                      track all due payments in the business
                      dashboard.
                    </p>
                  </div>

                </div>


                {/* BENEFIT 4 */}
                <div className="server-row">

                  <div className="server-img1">
                    <img
                      src="/v4.webp"
                      alt="GST Filing"
                    />
                  </div>

                  <div className="server-p1">
                    <h3>
                      GST filing made simpler and faster
                    </h3>

                    <p>
                      Filing GST is a challenge for business
                      owners and is a long process if done
                      manually. Using Vyapar billing software,
                      you can create GST reports and make the
                      GST filing process seamless.
                    </p>
                  </div>

                </div>


                {/* VYAPAR IMAGES */}
                <div className="server-row">
                  <img
                    src="/v5.png"
                    alt="Vyapar Software Feature"
                  />
                </div>

                <div className="server-row">
                  <img
                    src="/v6.png"
                    alt="Vyapar Software Dashboard"
                  />
                </div>

                <div className="server-row">
                  <img
                    src="/v7.png"
                    alt="Vyapar Software"
                  />
                </div>


                {/* SOURCE PRO ERP */}
                <div className="server-headingp">
                  <h2>Source Pro ERP</h2>
                </div>

                <div className="server-row">
                  <img
                    src="/so1.png"
                    alt="Source Pro ERP"
                  />
                </div>

                <div className="server-row">
                  <img
                    src="/so2.png"
                    alt="Source Pro ERP Software"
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
