 
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SectionNavbar, {
  NavItem,
} from "@/components/sectionnav";

import "./TallyServer.css";
import MyContact1 from "@/app/mycontact1/page";

const tallyNavItems: NavItem[] = [
  { label: "What is TSS", id: "what-is-tally" },
  { label: "Key Benefits", id: "key-benefits" },
  { label: "Pricing", id: "pricing" },
  { label: "Enquiry", id: "enquiry" },
];

const serverBenefits = [
  {
     
    title: "Connected GST,Banking & Payments",
    description:
      "    TallyPrime simplifies your GST filing, e-invoicing, reconciliation, and e-way bill generation processes, offering a seamless, integrated experience for complete compliance—without the need to visit the GST portal. With Connected Payments, you can also manage your payments from within TallyPrime, initiate payments, track real-time status, and reconcile instantly.",
  },
  {
     
    title: "TallyDrive for Secure Cloud Backup",
    description:
      "  Get automatic, secure backups with quick and easy data recovery.Schedule and store your TallyPrime data backups on TallyDrive cloud or other storage devices, restore them within seconds, and enjoy free storage of 1 GB for single user and 3 GB for multi user.",
  },
  {
     
    title: "Docs by Ira-AI-powerd Automation|Free Starter Pack",
    description:
      "  Automatically read, import and create transactions in TallyPrime from invoices — saving up to 80% of manual effort. Get 100 pages free with your TSS subscription.Documents are intelligently read and transactions are seamlessly created in TallyPrime.Review and validate every transaction before committing.Correct once and TallyPrime remembers and auto-applies the right values next time.",




  },
  {
     
    title: "Free Product Upgrades And Updates ",
    description:"Regular product updates ensure that your TallyPrime caters to your ever-changing business requirements.Avail new product enhancements & major releases for free.Ensure compatibility with the latest technological and statutory changes.",



  },
  {
    number: " ",
    title: "Online Access to your reports and data ",
    description:"Online and secured access to business reports on mobile or any device from anywhere, anytime. Additionally, you can remotely access your TallyPrime via Tally.NET services.Access key business reports from mobile or any device, anytime, anywhere by logging in to browser.Stay on top of critical reports like Bills Receivable & Payable, Stock Summary, Sales/Purchase Registers, P&L, and Balance Sheets.Make smarter, faster decisions on-the-go with online access to your business reports.Download and share reports or invoices seamlessly, anytime, anywhere.Remotely access your TallyPrime by connecting your company to our secured Tally.Net server.",
  },
  {
    number: " ",
    title: " Online Data Synchronization",
    description:"Decentralization of your books of accounts across branches is no more difficult. With TallyPrime’s data synchronization, you can synchronize data across your head office and branches, factories or warehouses.Sync and consolidate data across locations at the click of a button.Decide what data to sync and when, with complete control over the data exchange.Synchronize the data without needing to be ‘connected to each other live’ using on-demand synchronization.Get complete visibility with consolidated reports from all locations—covering financials, stock, and performance.",
  },
];

export default function TallyServer() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

const [selectedDuration, setSelectedDuration] = useState<1 | 2>(1);

const [autoRenew, setAutoRenew] = useState({
  Silver: false,
  Gold: true,
  Auditor: true,
});

const [cartItems, setCartItems] = useState<string[]>([]);
const [showCart, setShowCart] = useState(false);

const pricingPlans = [
  {
    name: "Silver",
    oneYearPrice: 4500,
    twoYearPrice: 8100,
  },
  {
    name: "Gold",
    oneYearPrice: 13500,
    twoYearPrice: 24300,
  },
  {
    name: "Auditor",
    oneYearPrice: 6750,
    twoYearPrice: 12150,
  },
];

const addToCart = (planName: string) => {
  setCartItems((previous) =>
    previous.includes(planName)
      ? previous
      : [...previous, planName]
  );
  setShowCart(true);
};


  // Accordion state
  const [activeBenefit, setActiveBenefit] =
  useState<number | null>(0);

  useEffect(() => {
  setLoading(true);

  const timer = window.setTimeout(() => {
    setLoading(false);
  }, 2000);

  return () => window.clearTimeout(timer);
}, [pathname]);

   
  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("tss-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll(".tss-reveal");

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [loading]);

  // Accordion click function
  const toggleBenefit = (index: number) => {
  setActiveBenefit((previous) =>
    previous === index ? null : index
  );
};

  return (
    <main className="tss-page">

      {/* OPENING LOADER */}

       {loading && (
  <div className="tss-transition">

    <div className="tss-box tss-box-blue"></div>
    <div className="tss-box tss-box-cyan"></div>
    <div className="tss-box tss-box-pink"></div>

  </div>
)}

      {/* HERO SECTION */}

      <section className="tss-hero">
        <div className="tss-hero-dots" />

        <div className="tss-hero-content">
          <p className="tss-breadcrumb">
            HOME / PRODUCTS / TALLYSOFTWARESERVER
          </p>

          <h1>
            TALLYSOFTWARE
            <br />
            <span>SERVER.</span>
          </h1>

          <h3>
            Enterprise Class Data Architecture.
          </h3>

          <p className="tss-hero-description">
            Powerful data management for growing
            businesses.
          </p>

          <div className="tss-hero-actions">
            <a href="#what-is-tally">
              Explore TallyPrime Server →
            </a>
          </div>
        </div>
      </section>

      {/* COMMON SECTION NAVBAR */}

      {!loading && (
  <SectionNavbar items={tallyNavItems} />
)}

      {/* SECTION 1: WHAT IS TALLY */}

      <section
        id="what-is-tally"
        className="tss-content-section"
      >
        <div className="tss-container tss-reveal">

          <p className="tss-small-heading">
            INTRODUCTION
          </p>

          <h2>
            What is <span>TSS?</span>
          </h2>

          <p className="tss-intro-text">
            Tally Software Services (TSS) is a software
            subscription for a collection of services which
            add great value to your TallyPrime by giving you
            the latest developments in technology and
            statutory laws. Free product upgrades, connected
            services to file and manage GST returns, banking,
            data exchange, online reports, and much more,
            adding more efficiency to your business operations.
          </p>

          <p className="tss-intro-text">
            TallyPrime Server is truly an Enterprise Class
            Product that helps fast-growing medium and
            large businesses improve their business
            efficiencies.
          </p>

        </div>
      </section>

      {/* SECTION 2: KEY BENEFITS ACCORDION */}

      <section
        id="key-benefits"
        className="tss-benefits-section"
      >
        <div className="tss-container">

          <div className="tss-section-heading tss-reveal">

            <p className="tss-small-heading">
              WHY TALLYSOFTWARE SERVER
            </p>

            <h2>
              Key <span>Benefits</span>
            </h2>

            <p>
              Improve business efficiency with powerful
              server capabilities.
            </p>

          </div>

           


<div className="tss-accordion">

  {serverBenefits.map((benefit, index) => {
    const isOpen = activeBenefit === index;

    return (
      <div
        key={`${benefit.number}-${index}`}
        className={`tss-accordion-item ${
          isOpen ? "active" : ""
        }`}
      >
        <button
          type="button"
          className="tss-accordion-title"
          onClick={() => toggleBenefit(index)}
          aria-expanded={isOpen}
        >
          <div className="tss-accordion-title-left">
            <span className="tss-benefit-number">
              {benefit.number}
            </span>

            <h3>{benefit.title}</h3>
          </div>

          <span className="tss-accordion-icon">
            {isOpen ? "−" : "+"}
          </span>
        </button>

        {isOpen && (
          <div className="tss-accordion-content">
            <p>{benefit.description}</p>
          </div>
        )}
      </div>
    );
  })}

</div>




        </div>
      </section>

      
{/* SECTION 3: TSS PRICING */}

<section
  id="pricing"
  className="tss-pricing-section"
>
  <div className="tss-pricing-container">

    <h2>Renew your TSS</h2>

    {/* DURATION SELECTOR */}

    <div className="tss-duration-selector">

      <button
        className={selectedDuration === 1 ? "selected" : ""}
        onClick={() => setSelectedDuration(1)}
      >
        1 year
      </button>

      <button
        className={selectedDuration === 2 ? "selected" : ""}
        onClick={() => setSelectedDuration(2)}
      >
        2 years
      </button>

    </div>

    {/* PRICING CARDS */}

    <div className="tss-pricing-grid">

      {pricingPlans.map((plan) => {

        const price =
          selectedDuration === 1
            ? plan.oneYearPrice
            : plan.twoYearPrice;

        const gst = Math.round(price * 0.18);

        return (
          <div
            className="tss-price-card"
            key={plan.name}
          >

            <div className="tss-price-card-header">

              <h3>{plan.name}</h3>

              <span>
                ₹ 18% GST (₹ {gst.toLocaleString("en-IN")})
              </span>

            </div>

            <h2>
              ₹ {price.toLocaleString("en-IN")}
            </h2>

            {/* AUTO RENEW */}

            <label className="tss-renew-checkbox">

              <input
                type="checkbox"
                checked={
                  autoRenew[plan.name as keyof typeof autoRenew]
                }
                onChange={(e) =>
                  setAutoRenew((previous) => ({
                    ...previous,
                    [plan.name]: e.target.checked,
                  }))
                }
              />

              Auto-renew until cancelled

            </label>

            {/* CART BUTTON */}

            <button
              className={`tss-cart-button ${
                plan.name === "Silver" ? "silver-button" : ""
              }`}
              onClick={() => {
                if (plan.name === "Silver") {
                  addToCart("Silver");
                } else {
                  addToCart(plan.name);
                }
              }}
            >

              {cartItems.includes(plan.name)
                ? "View Cart ✓"
                : plan.name === "Silver"
                  ? "View Cart"
                  : "Add to Cart 🛒"}

            </button>

          </div>
        );
      })}

    </div>

    {/* CART SUMMARY */}

    {showCart && (
      <div className="tss-cart-summary">

        <div className="tss-cart-summary-header">
          <h3>Your Cart</h3>

          <button
            onClick={() => setShowCart(false)}
          >
            ×
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cartItems.map((name) => {
            const plan = pricingPlans.find(
              (item) => item.name === name
            );

            if (!plan) return null;

            const price =
              selectedDuration === 1
                ? plan.oneYearPrice
                : plan.twoYearPrice;

            return (
              <p key={name}>
                {name} - ₹ {price.toLocaleString("en-IN")}
                {" "}
                ({selectedDuration} year)
              </p>
            );
          })
        )}

      </div>
    )}

    {/* WHAT YOU GET */}

    <div className="tss-what-you-get">

      <h3>What you get</h3>

      <div className="tss-benefits-list">

        <p>✔ Free upgrades to all major release</p>

        <p>
          ✔ Connected Services for GST, Banking and WhatsApp Business
        </p>

        <p>
          ✔ Anytime, Anywhere Access to reports and TallyPrime
        </p>

        <p>
          ✔ Online Data Sync and consolidation
        </p>

      </div>

    </div>

  </div>
</section>


      {/* SECTION 4: ENQUIRY / CONTACT */}

      <section
        id="enquiry"
        className="tss-enquiry-section"
      >
        <MyContact1 />
      </section>

    </main>
  );
}
