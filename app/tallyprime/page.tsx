 
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SectionNavbar, {
  NavItem,
} from "@/components/sectionnav";

import "./tallyprime.css";
import MyContact1 from "@/app/mycontact1/page";

const tallyNavItems: NavItem[] = [
  { label: "What is Tallyprime", id: "what-is-tallyprime" },
  { label: "Key Benefits", id: "key-benefitsprime" },
  { label: "TSS", id: "pricingprime" },
  { label: "Enquiry", id: "enquiryprime" },
];

const serverBenefits = [
  {
     
    title: " High concurrency- Work without interruptions",
    description:
      " Multiple users will be able to simultaneously load companies, save transactions, export reports, print reports, import data, take backup and perform other data related activities without experiencing any downtime. This will directly result in optimal utilization of man hours as the velocity at which a task gets completed will increase. Further, the users will be able to seamlessly work on the same data. Your Data will always be real-time, consistent, and accurate.",
  },
  {
     number: " ",
    title: "Secured by design- Controlled access to data files ",
    description:
      "  When data files are managed through TallyPrime Server, the location of the data on the server is not required. The name of the data server is sufficient to access and operate TallyPrime. Operations over the company data like backup and restore are controlled with server level permissions available with authorization only. This ensures better control over user’s access to data.   ",
  },
  {
     number: " ",
    title: "High reliability- Minimizing system downtime for uniterrupted operations ",
    description:
      "   Continue recording transactions or viewing reports while taking backup with no compromise on speed or access or accuracy. It also limits discrepancies at the client end to the client systems and ensures that neither data on the server nor the operations of other users get impacted. Thus, improves work productivity and business performance by avoiding disruption of work and ensuring zero downtime. ",




  },
  {
     
    title: "Business process optimization-Smarter monitoring & control ",
    description:
      "  A comprehensive monitoring capability allows authorized users to manage user sessions, such as who is logged in and activities in progress. Also, with the ability to track, monitor user activities /sessions and even disconnect users, if required, it helps to optimize processes or system usage for enhanced productivity.  ",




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
            HOME / PRODUCTS / TALLY
          </p>

          <h1>
            TALLY
            <br />
            <span>PRIME</span>
          </h1>

          <h3>
            Enterprise Class Data Architecture.
          </h3>

          <p className="tss-hero-description">
            Powerful data management for growing
            businesses.
          </p>

          <div className="tss-hero-actions">
            <a href="#what-is-tallyprime">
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
        id="what-is-tallyprime"
        className="tss-content-section"
      >
        <div className="tss-container tss-reveal">

          <p className="tss-small-heading">
            INTRODUCTION
          </p>

          <h2>
            What is  <span>TallyPrime Server?</span>
          </h2>

          <p className="tss-intro-text">
            TallyPrime Server offers powerful data server capabilities over the Gold license. This server-based Data Architecture unleashes greater concurrency, secured data access, and advanced monitoring capabilities. TallyPrime Server is truly an Enterprise Class Product that helps fast-growing medium and large businesses improve their business efficiencies.
          </p>

           

        </div>
      </section>

      {/* SECTION 2: KEY BENEFITS ACCORDION */}

      <section
        id="key-benefitsprime"
        className="tss-benefits-section"
      >
        <div className="tss-container">

          <div className="tss-section-heading tss-reveal">

             

            <h2>
             Key benefits of <span>TallyPrime Server</span>
            </h2>

             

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

      
 
{/* SECTION: TALLYPRIME SERVER BUSINESS FIT */}

<section
id="pricingprime"
 className="tss-business-fit">

  <div className="tss-business-fit-container">

    <div className="tss-business-fit-heading">

      <h2>
        Find out if TallyPrime Server is right for your business
      </h2>

      <p>
        Below are some of the indicative scenarios to help you
        decide the fitment of TallyPrime Server for your business.
      </p>

    </div>

    <div className="tss-fit-grid">

      {/* SCENARIO 1 */}

      <div className="tss-fit-item">

        <div className="tss-fit-icon">
          <svg
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="8" y="48" width="12" height="25" fill="#159DB7"/>
            <rect x="27" y="38" width="12" height="35" fill="#159DB7"/>
            <rect x="46" y="25" width="12" height="48" fill="#159DB7"/>
            <rect x="65" y="12" width="10" height="61" fill="#159DB7"/>
            <path
              d="M8 39L25 22L36 29L65 7"
              stroke="#F5AD19"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M54 7H65V18"
              stroke="#F5AD19"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <p>
          You are a growing business with 10+ employees
          performing various operations simultaneously.
        </p>

      </div>

      {/* SCENARIO 2 */}

      <div className="tss-fit-item">

        <div className="tss-fit-icon">
          <svg
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="40" cy="18" r="13" fill="#159DB7"/>
            <circle cx="16" cy="34" r="9" fill="#159DB7"/>
            <circle cx="64" cy="34" r="9" fill="#159DB7"/>
            <path
              d="M18 66C18 48 27 38 40 38C53 38 62 48 62 66"
              fill="#159DB7"
            />
            <path
              d="M2 64C2 51 7 43 16 43C21 43 25 46 28 51"
              fill="#159DB7"
            />
            <path
              d="M78 64C78 51 73 43 64 43C59 43 55 46 52 51"
              fill="#159DB7"
            />
            <path
              d="M40 44L35 55L40 68L45 55L40 44Z"
              fill="#F5AD19"
            />
          </svg>
        </div>

        <p>
          A business where multiple users are connected to
          the same data and there is a need for an
          administrator to manage the data access and also
          monitor the user's activities.
        </p>

      </div>

      {/* SCENARIO 3 */}

      <div className="tss-fit-item">

        <div className="tss-fit-icon">
          <svg
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 72V23L42 12V72"
              fill="#159DB7"
            />
            <path
              d="M42 72V5L69 13V72"
              fill="#159DB7"
            />
            <path
              d="M5 72H76"
              stroke="#159DB7"
              strokeWidth="4"
            />
            <path
              d="M20 34H27V42H20V34ZM20 50H27V58H20V50ZM49 24H55V32H49V24ZM49 41H55V49H49V41ZM49 57H55V65H49V57Z"
              fill="#F5AD19"
            />
          </svg>
        </div>

        <p>
          A business with multiple branches and head office.
          All the transactions of Branch office are
          consolidated to Head office while the local users
          are still operating smoothly.
        </p>

      </div>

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

    </main>
  );
}
