 
"use client";

import React, { useRef } from "react";
import PageIntro from "@/components/PageIntro";

// Feature interface
interface Feature {
  title: string;
  description: string;
  image: string;
  category: string;
}

// Reusable Carousel Component
interface FeatureCarouselProps {
  heading: string;
  features: Feature[];
}

const FeatureCarousel: React.FC<FeatureCarouselProps> = ({
  heading,
  features,
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction === "right" ? 450 : -450,
        behavior: "smooth",
      });
    }
  };

  return (
    
    <section className="feature-section">

      <div className="feature-heading">
        <h2>{heading}</h2>
      </div>

      <div className="carousel-wrapper">

        {/* Previous Button */}
        <button
          className="arrow-btn left-arrow"
          onClick={() => scroll("left")}
          aria-label="Previous cards"
        >
          &#8249;
        </button>

        {/* Cards */}
        <div className="feature-slider" ref={sliderRef}>
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>

              <div className="feature-image">
                <img
                  src={feature.image}
                  alt={feature.title}
                />
              </div>

              <div className="feature-content">

                <span className="feature-category">
                   
                </span>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

              </div>

            </div>
          ))}
        </div>

        {/* Next Button */}
        <button
          className="arrow-btn right-arrow"
          onClick={() => scroll("right")}
          aria-label="Next cards"
        >
          &#8250;
        </button>

      </div>
    </section>
  );
};

// First Section Data
const features: Feature[] = [
  {
    category: "Reports",
    title: "Advanced reports for better insights",
    description:
      "Create filtered business overview reports by associating reporting tags with transactions. Get insights into core areas of accounting so you can make informed business decisions. Oversee changes made to your transactions with activity logs and audit trails.",
    image: "/zoho1.png",
  },
  {
    category: "Invoicing",
    title: "Invoice Customers Without a Sweat",
    description:
      "Generate invoices and set up reminders to track your receivables. Follow invoices up with customers, set up recurring invoices, record payments, and be on track with all your receivables.",
    image: "/zoho2.png",
  },
  {
    category: "Payments",
    title: "Swift, Secure Online Payments",
    description:
      "Integrate Zoho Books with various online payment gateways, autocharge for recurring transactions, and get paid automatically every time.",
    image: "/zoho3.png",
  },
  {
    category: "Expenses",
    title: "Simple expense tracking",
    description:
      "Categorize expenses for simplified expense tracking. Record bills for expenses and keep track of them until they are paid off. Upload receipts and let Zoho Books extract data for you automatically via autoscan.",
    image: "/zoho4.png",
  },
  {
    category: "Accounting",
    title: "Reconciliation in seconds",
    description:
      "Fetch statements automatically from bank feeds into your accounts. Set up custom criteria and bank rules to categorize and match imported bank transactions automatically. Reconcile accounts in minutes, and be audit-ready at all times.",
    image: "/zoho5.png",
  },
  {
    category: "Inventory",
    title: "Complete inventory control",
    description:
      "Add items and track inventory for your entire range of products. Set reorder points and get notified when it's time to replenish stock. Manage promotional pricing for items with price lists.",
    image: "/zoho6.png",
  },
];

// Second Section Data
const secondFeatures: Feature[] = [
  {
    category: "Automation",
    title: "Engage people, not process",
    description:
      "Scaling up your business fast? Add your new hires to your payroll in a few simple steps, and manage all their information centrally. Administer employees' information and records. Choose how you want to pay your employees. Manage your employee exit process.",
    image: "/zoho7.png",
  },
  {
    category: "Analytics",
    title: "Run payroll in no time",
    description:
      "It's time to turn your payroll chaos into order. Automatic payroll calculations help you to process pay runs without breaking a sweat. Systemize your pay schedule. Process and approve pay runs in a few steps. Accommodate one-time or recurring bonus pay runs.",
    image: "/zoho8.png",
  },
  {
    category: "Customer Management",
    title: "Keep up with tax regulations",
    description:
      "We'll help you make accurate tax deductions along with tax-ready reports. Generate Form 16 for employees to submit income tax returns. Incorporate statutory components (PF, ESI, PT, Income tax) as per Indian law. Know your year-to-date payroll cost and tax liabilities.",
    image: "/zoho9.png",
  },
  {
    category: "Online Payments",
    title: "Fast Employee Onboarding",
    description:
      "Manage your employees and stay on top of your onboarding process Chart the right course for your payroll operations from the day you hire your first employee.",
    image: "/zoho10.png",
  },
  {
    category: "Online Payments",
    title: "Powerful Administration",
    description:
      "Streamline your administration tasks and manage payroll like a pro Zoho Payroll is everything you need to administer payroll for your organization. You can grant user roles and permissions, delegate responsibilities, oversee approvals, and build your organization your way.",
    image: "/zoho10.png",
  },
  {
    category: "Online Payments",
    title: "Effortless Payroll Processing",
    description:
      "Automate and complete your payroll processing in minutes Stop spending weeks on payroll processing. Zoho Payroll has everything you need to complete your payroll and post-payroll activities faster.",
    image: "/zoho10.png",
  },
];

// Main Page
export default function ZohoPage() {
  return (
    <PageIntro
              title="ZOHO"
              subtitle="Smart Business Management"
            >
    <main>

      {/* First Carousel Section */}
      <FeatureCarousel
        heading="Why choose Zoho Invoice?"
        features={features}
      />

      {/* Second Carousel Section */}
     <h2 className="zoho-inventory-heading">Zoho Inventory</h2>
     
      <FeatureCarousel
        heading="From MSMEs to large-scale corporations, Zoho Inventory supports all businesses"
        features={secondFeatures}
      />

     {/* Third Section - Image + Information + Image */}
      <section className="zoho-info-section">

        {/* First Div - Image */}
        <div className="zoho-info-image">
          <img
            src="/zoho11.png"
            alt="Zoho Inventory"
          />
        </div>

        {/* Second Div - Information */}
        <div className="zoho-info-content">
          <span className="info-category">
             
          </span>

          <h2>
            Vedant Soft Most Trusted Zoho Partner in India
          </h2>

          <p>
           The capabilities of the Zoho ecosystem are endless. Exploring Zoho Products is one thing and finding out which Zoho applications best suit your business is another thing.This is why Zoho Customers seeking an expert help to ease their entry into the world of Zoho.That expert is Zoho Partner.
          </p>
          <p>Being a Zoho Managed Service Provider, We understand Zoho better than others and have a proven track record of successfully completed projects (including Zoho CRM, Zoho Creator, Zoho One, Zoho Books, Zoho Desk, Zoho Inventory) across varied business & industry verticals.</p>
          <p>Our Zoho Implementation specialists will help you overcome some of the most challenging business challenges associated with Zoho implementations regardless of how large or small your project is. Our Business Analyst work closely with you to understand your goals, business challenges, how your company operates, and identifying the inefficiencies in your business process.</p>
          <p>After evaluating all of it, we will begin to plan your Zoho implementation tailored to meet your business goals and needs.</p>
          <p>We will approach your business holistically – meaning we don’t just look at the problem you are facing today but also for the future needs that arise as your business evolves and scale.We work towards ensuring they get met.This way of working has helped us become a best Zoho Partner in India.</p>
          <p>If you're using Zoho for the first time or already using a Zoho but it is not getting the results you desire, our certified Zoho developer will set up, configure & make Zoho to work for your business.</p>

           
        </div>

        {/* Third Div - Image */}
        <div className="zoho-info-image">
          <img
            src="/zohoim.png"
            alt="Zoho Inventory Dashboard"
          />
        </div>

      </section>

    </main>
    </PageIntro>
  );
}
