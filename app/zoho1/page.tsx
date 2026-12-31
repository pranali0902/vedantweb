 
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import PageIntro from "@/components/PageIntro";
import SectionNavbar, {
  NavItem,
} from "@/components/sectionnav";
import Contact from "@/components/Contact";
import ZohoCarousel from "@/components/ZohoCarousel";
import MyContact1 from "@/app/mycontact1/page";
import { features } from "@/data/zohoFeatures";

import "./zoho1.css";

const zohoNavItems: NavItem[] = [
  { label: "Zoho Books", id: "zoho-overview" },
  { label: "Features", id: "zoho-features" },
  { label: "Benefits", id: "zoho-benefits" },
  { label: "Enquiry", id: "zoho-enquiry" },
];

export default function ZohoInvoicePage() {
  const pathname = usePathname();

  const [loading, setLoading] = useState(true);

  // SAME WHO-WE-ARE PAGE LOADER
  useEffect(() => {
    setLoading(true);

    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {/* BOX ANIMATION */}

      {loading && (
        <div className="about-transition">
          <div className="about-box about-box-blue"></div>
          <div className="about-box about-box-cyan"></div>
          <div className="about-box about-box-pink"></div>
        </div>
      )}

      {/* PAGE CONTENT */}

      <section className="tss-hero">
    <div className="tss-hero-dots" />

    <div className="tss-hero-content">
      <p className="tss-breadcrumb">
        HOME / PRODUCTS / ZOHO BOOKS
      </p>

      <h1>
        ZOHO
        <br />
        <span>BOOKS.</span>
      </h1>

      <h3>
        Smart Business Accounting Software.
      </h3>

      <p className="tss-hero-description">
        Simplify accounting, manage invoices, track expenses
        and stay GST compliant with Zoho Books.
      </p>

      <div className="tss-hero-actions">
        <a href="#zoho-overview">
          Explore Zoho Books →
        </a>
      </div>
    </div>
  </section>

          {/* SEARCHBAR / SECTION NAVBAR */}
{!loading && (
  <SectionNavbar items={zohoNavItems} />
)}
          {/* OVERVIEW SECTION */}

          <main className="zoho-content">

             
<section
  id="zoho-overview"
  className="zoho-overview-section"
>
  <div className="zoho-overview-container">

    {/* LEFT CONTENT */}
    <div className="zoho-overview-text">
      <h2>What is Zoho Books?</h2>

      <p>
        Zoho Books is your one-stop platform for managing your
        accounting tasks and organizing your transactions. It's
        a single secure location to keep up with your company's
        bills and invoices, reconcile your bank statements,
        control your spending, oversee projects, and eliminate
        GST compliance worries.
      </p>
    </div>

    {/* RIGHT IMAGE */}
    <div className="zoho-overview-image">
      <img
        src="/zoho.jpg"
        alt="Zoho Books Accounting Software"
      />
    </div>

  </div>
</section>


            {/* FEATURES SECTION */}

            <section
              id="zoho-features"
              className="zoho-features-section"
            >
              <ZohoCarousel
                heading="Why choose Zoho Books?"
                features={features}
              />
            </section>

            {/* BENEFITS SECTION */}

             
<section
  id="zoho-benefits"
  className="zoho-detail-section zoho-benefits-section"
>
  <div className="zoho-benefits-heading">
    <h2>Benefits of Zoho Books</h2>
    <p>
      Powerful accounting solutions designed for every type of business.
    </p>
  </div>

  <div className="zoho-benefits-grid">

    {/* Card 1 */}
    <div className="zoho-benefit-card">
      <div className="zoho-benefit-icon-bg">
        <div className="zoho-benefit-icon blue">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M4 8L12 4L20 8V20H4V8Z" stroke="currentColor" strokeWidth="2" />
            <path d="M8 20V13H16V20M9 9H15" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <h3>Small-scale business</h3>
      <p>
        Get paid on time, track expenses, automate tasks, and make
        informed financial decisions.
      </p>

       
    </div>

    {/* Card 2 */}
    <div className="zoho-benefit-card">
      <div className="zoho-benefit-icon-bg">
        <div className="zoho-benefit-icon black">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="8" height="16" stroke="currentColor" strokeWidth="2" />
            <rect x="14" y="9" width="6" height="11" stroke="currentColor" strokeWidth="2" />
            <path d="M7 8H9M7 12H9M16 13H18" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <h3>Mid-market business</h3>
      <p>
        Go global! Use multi-currency feature, advanced integrations,
        analytics, and customization.
      </p>

       
    </div>

    {/* Card 3 */}
    <div className="zoho-benefit-card">
      <div className="zoho-benefit-icon-bg">
        <div className="zoho-benefit-icon yellow">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="4" y="7" width="16" height="13" stroke="currentColor" strokeWidth="2" />
            <path d="M9 7V4H15V7M8 12H10M14 12H16M8 16H16" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <h3>For students</h3>
      <p>
        Developed exclusively for students to experiment and
        self-learn cloud accounting.
      </p>

       
    </div>

    {/* Card 4 */}
    <div className="zoho-benefit-card">
      <div className="zoho-benefit-icon-bg">
        <div className="zoho-benefit-icon blue">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="6" r="3" stroke="currentColor" strokeWidth="2" />
            <path d="M5 20C5 15 8 12 12 12C16 12 19 15 19 20M12 13L10 17L12 20L14 17L12 13Z" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <h3>For accountants</h3>
      <p>
        An expert accountant community to manage books and
        streamline finances.
      </p>

       
    </div>

  </div>
</section>


            {/* ENQUIRY SECTION */}

           
<section
  id="zoho-enquiry"
  className="zoho-detail-section "
>
  <MyContact1 />
</section>


          </main>

         
       
    </>
  );
}
