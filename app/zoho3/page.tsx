 
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import "./zoho3.css";

export default function ZohoPartnerPage() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {/* PAGE OPEN LOADER */}
      {loading && (
        <div className="about-transition">
          <div className="about-box about-box-blue"></div>
          <div className="about-box about-box-cyan"></div>
          <div className="about-box about-box-pink"></div>
        </div>
      )}

      <main className="zoho-partner-page">

        {/* HERO SECTION */}
        <section className="tss-hero">
          <div className="tss-hero-dots" />

          <div className="tss-hero-content">
            <p className="tss-breadcrumb">
              HOME / PRODUCTS / ZOHO IMPLEMENTATION
            </p>

            <h1>
              ZOHO
              <br />
              <span>IMPLEMENTATION.</span>
            </h1>

            <h3>
              Your Trusted Zoho Partner in India.
            </h3>

            <p className="tss-hero-description">
              Simplify your business operations with expert Zoho
              implementation, customization and support.
            </p>

            <div className="tss-hero-actions">
              <a href="#zoho-partner-overview">
                Explore Zoho Implementation →
              </a>
            </div>
          </div>
        </section>

        {/* ZOHO PARTNER INFORMATION */}
        <section
          id="zoho-partner-overview"
          className="zoho-info-section"
        >
          <div className="zoho-info-content">

            <h2>
              Vedant Soft Most Trusted Zoho Partner in India
            </h2>

            <p>
              The capabilities of the Zoho ecosystem are endless.
              Exploring Zoho Products is one thing and finding out
              which Zoho applications best suit your business is
              another thing. This is why Zoho Customers seeking an
              expert help to ease their entry into the world of Zoho.
              That expert is Zoho Partner.
            </p>

            <p>
              Being a Zoho Managed Service Provider, We understand
              Zoho better than others and have a proven track record
              of successfully completed projects (including Zoho CRM,
              Zoho Creator, Zoho One, Zoho Books, Zoho Desk, Zoho
              Inventory) across varied business & industry verticals.
            </p>

            <p>
              Our Zoho Implementation specialists will help you
              overcome some of the most challenging business
              challenges associated with Zoho implementations
              regardless of how large or small your project is.
              Our Business Analyst work closely with you to understand
              your goals, business challenges, how your company
              operates, and identifying the inefficiencies in your
              business process.
            </p>

            <p>
              After evaluating all of it, we will begin to plan your
              Zoho implementation tailored to meet your business
              goals and needs.
            </p>

            <p>
              We will approach your business holistically – meaning
              we don’t just look at the problem you are facing today
              but also for the future needs that arise as your
              business evolves and scale. We work towards ensuring
              they get met. This way of working has helped us become
              a best Zoho Partner in India.
            </p>

            <p>
              If you're using Zoho for the first time or already
              using a Zoho but it is not getting the results you
              desire, our certified Zoho developer will set up,
              configure & make Zoho to work for your business.
            </p>

          </div>

          <div className="zoho-info-image">
            <img
              src="/zohoim.png"
              alt="Zoho Dashboard"
            />
          </div>
        </section>

      </main>
    </>
  );
}
