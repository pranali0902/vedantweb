 
"use client";

import { useEffect } from "react";
import PageIntro from "@/components/PageIntro";

export default function WhatsNew() {

  useEffect(() => {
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
      ".whats-new-card, .whats-new-item"
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <PageIntro
      title="TallyPrime"
      subtitle="Latest TallyPrime Updates"
    >
      {/* TOP BANNER */}
  <section className="product-features1">

    <div className="main-tally">
      <h2>
        Get the best upgrade for your business
        with TallyPrime 7.1
      </h2>

      <img src="/tally.jpg" alt="TallyPrime" />
    </div>

     

  </section>

      {/* WHAT'S NEW SECTION */}
      <section className="product-features1">
        <div className="container">

          <div className="server-heading1">
            <h2>What's New</h2>
            <p>
              Explore the latest updates, features and solutions.
            </p>
          </div>

          <div className="whats-new-grid">

            <article className="whats-new-card">
              <div className="whats-new-image">
                <img src="/card1.svg" alt="TallyPrime Update" />
              </div>
              <div className="whats-new-content">
                <h3>TallyPrime Latest Version</h3>
                <p>
                  Get all key insights in visual format at one
                  place with all-new reports dashboard.
                </p>
              </div>
            </article>

            <article className="whats-new-card">
              <div className="whats-new-image">
                <img src="/card2.svg" alt="GST Updates" />
              </div>
              <div className="whats-new-content">
                <h3>GST & Accounting Updates</h3>
                <p>
                  Print UDYAM registration number and simplify
                  payment management in compliance with MSME rules.
                </p>
              </div>
            </article>

            <article className="whats-new-card">
              <div className="whats-new-image">
                <img src="/card3.svg" alt="Cloud Solutions" />
              </div>
              <div className="whats-new-content">
                <h3>Business on Cloud</h3>
                <p>
                  Seamlessly import data from Excel to TallyPrime
                  in a few seconds.
                </p>
              </div>
            </article>

          </div>
        </div>
      </section>


      {/* TALLY FEATURES SECTION */}
      <section className="product-features1">
        <div className="container">

          <div className="server-heading1">
            <h2>Do More with TallyPrime</h2>
            <p>
              Explore powerful features designed to simplify
              your business operations.
            </p>
          </div>

          <div className="whats-new-grid">

            <div className="whats-new-item">
              <div className="whats-new-image">
                <img src="/img1.svg" alt="E-invoicing" />
              </div>
              <p>
                Generate digitally signed GST compliant
                e-invoices with QR code easily.
              </p>
            </div>

            <div className="whats-new-item">
              <div className="whats-new-image">
                <img src="/img2.svg" alt="Ledgers" />
              </div>
              <p>
                Save crucial time with pre-designed ledgers
                and stock groups.
              </p>
            </div>

            <div className="whats-new-item">
              <div className="whats-new-image">
                <img src="/img3.svg" alt="GST Reconciliation" />
              </div>
              <p>
                Import GSTR-2A/2B statement to automatically
                reconcile and flag mismatches in TallyPrime.
              </p>
            </div>

            <div className="whats-new-item">
              <div className="whats-new-image">
                <img src="/img4.svg" alt="Cloud Access" />
              </div>
              <p>
                Securely access your business data anytime,
                anywhere using a web browser.
              </p>
            </div>

            <div className="whats-new-item">
              <div className="whats-new-image">
                <img src="/img5.svg" alt="Business Reports" />
              </div>
              <p>
                Get critical business information at your
                fingertips with powerful and personalised
                business reports.
              </p>
            </div>

            <div className="whats-new-item">
              <div className="whats-new-image">
                <img src="/img6.svg" alt="GST Filing" />
              </div>
              <p>
                Stay on top of compliance with Tally's
                accurate GST filing capabilities.
              </p>
            </div>

            <div className="whats-new-item">
              <div className="whats-new-image">
                <img src="/img7.svg" alt="Bank Reconciliation" />
              </div>
              <p>
                Automatically reconcile your books of
                accounts with your bank statements.
              </p>
            </div>

            <div className="whats-new-item">
              <div className="whats-new-image">
                <img src="/img8.svg" alt="Inventory Management" />
              </div>
              <p>
                Stay on top of your inventory with reports
                such as stock ageing analysis, movement
                analysis, reorder levels and more.
              </p>
            </div>

            <div className="whats-new-item">
              <div className="whats-new-image">
                <img src="/img9.svg" alt="Go To Feature" />
              </div>
              <p>
                With the new 'Go To' feature, you can move
                from an invoice creation screen to any report,
                and come back to where you started without
                losing data or progress.
              </p>
            </div>

          </div>
        </div>
      </section>

    </PageIntro>
  );
}
