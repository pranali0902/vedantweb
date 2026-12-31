 
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  Database,
  Users,
  Cloud,
  BriefcaseBusiness,
} from "lucide-react";


// All service categories
const categories = [
  {
    number: "01",
    title: "Tally Prime & Statutory",
    services: [
      {
        name: "India's #1 Accounting,Inventory & Taxation Software",
        slug: "tally",
        label: "TallyPrime & server9",
      },
      {
        name: "Custom Invoice Formats, Free TDL & 350+ Add-Ons",
        slug: "tdl",
        label: "Tally Customization & TDL",
      },
      {
        name: "7-Day Dedicated Support, Data Sync & Upgrades",
        slug: "amc",
        label: "Tally AMC & Why Renew TSS",
      },
       
    ],
    icon: Database,
    gradient: "linear-gradient(135deg,#172C50,#245A91)",
  },

  {
    number: "02",
    title: "Cloud & Infrastructure",
    services: [
      {
        name: "Fast & Reliable Anywhere Access for Multi-Branch Teams",
        slug: "tally-on-cloud",
        label: "Tally On Cloud",
      },
      {
        name: "Dedicated Cloud Hosting for Accounting & Pharma ERPs",
        slug: "margepr-cloud",
        label: "Busy & MargERP on Cloud",
      },
      {
        name: "Automated Scheduled Data Protection & Instant Recovery",
        slug: "backup-on-cloud",
        label: "Backup ON Cloud",
      },
       
    ],
    icon: BriefcaseBusiness,
    gradient: "linear-gradient(135deg,#242C50,#68518B)",
  },

  {
    number: "03",
    title: "Business Software & ERP",
    services: [
      {
        name: "Zoho Books,Invoice,Inventory,Payroll & AMC",
        slug: "zoho",
        label: "Zoho Suite",
      },
       
      {
        name: "HRMS,HRIS,Payroll & Fixed Assets Management",
        slug: "hrms",
        label: "HRMS & Payroll",
      },
      {
        name: "Enterprise ERP Built to Scale With Your Growth",
        slug: "sap",
        label: "SAP Business One",
      },
      {
        name: "Complete GST Billing,Inventory & Trade ERP",
        slug: "busy",
        label: "Busy & Marg ERP",
      },
      {
        name: "Streamlined Billing & Manufacturing ERP Suite",
        slug: "vyapar",
        label: "Vyapar & SourcePRO ERP",
      },
       
    ],
    icon: Users,
    gradient: "linear-gradient(135deg,#123C48,#267C7C)",
  },

  {
    number: "04",
    title: "Services & Vertical Modules",
    services: [
      {
        name: "Implementation,Corporate Training & 7-days AMC",
        slug: "amc-asc",
        label: "AMC/ASC & Training",
      },
      {
        name: "WhatsApp Module, DMS, Auto Backup, QR & Sign",
        slug: "add-ons",
        label: "Featured Add-On Modules",
      },
       
      {
        name: "Custom Web Portals, API Sync & GST Calculator",
        slug: "web",
        label: "Web Development & Integration",
      },
    ],
    icon: Cloud,
    gradient: "linear-gradient(135deg,#142D55,#2868A9)",
  },
];

// Individual page URL mapping
const serviceRoutes: Record<string, string> = {
  // Tally pages
  tally: "/tallyprime",
  tdl: "/services/customization",
  amc: "/tss",
  "web-app": "/web-app",

  // Cloud pages
  "tally-on-cloud": "/tally-on-cloud",
  "margepr-cloud": "/marg-on-cloud",
  "backup-on-cloud": "/backup",
  

  // Business software pages
  zoho: "/zohom",
  udaan: "/udaan",
  hrms: "/spine",
  sap: "/Sap",
  busy: "/marg",
  vyapar: "/vyapar",
  digicard: "https://vdigicard.com/",

  // Services pages
  "amc-asc": "/services/tally-amc",
  "add-ons": "/services/tally-ons",
  seller: "/seller",
  web: "/web",

   
};

export default function AnimatedOfferings() {
  const router = useRouter();

  const [active, setActive] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const handleServiceClick = (slug: string) => {
    const path = serviceRoutes[slug];

    if (!path) return;

    if (path.startsWith("https://") || path.startsWith("http://")) {
      window.open(path, "_blank", "noopener,noreferrer");
    } else {
      router.push(path);
    }
  };

  return (
    <section className="offerings-section" id="offerings">
      <div className="offerings-container">

        {/* Heading */}
        <motion.div
          className="offerings-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="trust-heading">
            What We <span>Offer</span>
          </h2>

          <p>
            From first install to daily reporting, one partner for your
            whole Tally setup.
          </p>
        </motion.div>

        {/* Categories */}
        <div
          className="offerings-layout"
          role="tablist"
          aria-label="Our services"
        >
          {categories.map((item, index) => {
            const isActive =
              active === index || (active === null && index === 0);

            const Icon = item.icon;

            return (
              <article
                className={`offering-panel${isActive ? " active" : ""}`}
                key={item.number}
                onMouseEnter={() => setActive(index)}
              >

                {/* Category button */}
                <button
                  type="button"
                  className="offering-panel-trigger"
                  id={`offer-tab-${item.number}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`offer-panel-${item.number}`}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                >
                  <span className="offering-number">
                    {item.number}
                  </span>

                  <span className="offering-tab-title">
                    {item.title}
                  </span>
                </button>

                {/* Animated category content */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      className="offering-panel-content"
                      id={`offer-panel-${item.number}`}
                      role="tabpanel"
                      aria-labelledby={`offer-tab-${item.number}`}
                      key={item.number}
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, y: 14 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        reduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 8 }
                      }
                      transition={{
                        duration: reduceMotion ? 0 : 0.28,
                        delay: reduceMotion ? 0 : 0.12,
                      }}
                    >

                      {/* Services list */}
                      <div className="offering-services">

                        {item.services.map((service) => {
                          const href =
                            serviceRoutes[service.slug.trim()] ??
                            `/${service.slug.trim()}`;

                          return (
                           <a
  key={`${item.number}-${service.slug}`}
  href={href}
  onClick={(e) => {
    if (service.slug === "digicard") {
      e.preventDefault();
      handleServiceClick(service.slug);
    }
  }}
  className="offering-service"
>
  <span>
    <small>{service.label}</small>
    {service.name}
  </span>

  <ArrowUpRight
    size={16}
    aria-hidden="true"
  />
</a>
                          );
                        })}

                      </div>

                      {/* Category visual */}
                      <div
                        className="offering-visual"
                        style={{ background: item.gradient }}
                        aria-hidden="true"
                      >
                        <span className="offer-glow-dot dot-one" />
                        <span className="offer-glow-dot dot-two" />
                        <span className="offer-glow-dot dot-three" />
                        <span className="offer-glow-dot dot-four" />
                        <span className="offer-glow-dot dot-five" />

                        <Icon
                          className="offering-visual-icon"
                          size={42}
                          strokeWidth={1.2}
                        />
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>

              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
