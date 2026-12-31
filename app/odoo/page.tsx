 
"use client";

import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { ArrowRight } from "lucide-react";

const applications = [
  {
    title: "Accounting",
    description:
      "Manage financial transactions, reports, expenses and business accounts.",
    href: "/apps/accounting",
    image: "/odoo-accounting.svg",
  },
  {
    title: "CRM",
    description:
      "Manage leads, customers and improve your customer relationships.",
    href: "/apps/crm",
    image: "/odoo-crm.svg",
  },
  {
    title: "Sales",
    description:
      "Manage sales orders, customers, products and sales performance.",
    href: "/apps/sales",
    image: "/odoo-sales.svg",
  },
  {
    title: "Invoicing",
    description:
      "Create professional invoices, manage payments and track billing.",
    href: "/apps/invoicing",
    image: "/odoo-invoicing.svg",
  },
];

export default function OdooPage() {
  return (
    <PageIntro
      title="ODOO"
      subtitle="Complete Business Management Solutions"
    >
      <section className="odoo-app-section">

        <div className="odoo-app-heading">
          <span>ODOO APPLICATIONS</span>

          <h2>Explore Our Odoo Business Apps</h2>

          <p>
            Discover powerful business applications designed
            to simplify your daily operations.
          </p>
        </div>

        <div className="odoo-app-grid">

          {applications.map((app, index) => (
            <Link
              href={app.href}
              className="odoo-app-card"
              key={app.title}
              style={{
                animationDelay: `${index * 0.15}s`,
              }}
            >

              {/* Application Image */}
              <div className="odoo-app-image">
                <img
                  src={app.image}
                  alt={app.title}
                />
              </div>

              {/* Application Information */}
              <div className="odoo-app-content">

                <h3>{app.title}</h3>

                <p>{app.description}</p>

                <div className="odoo-app-explore">
                  Explore Application
                  <ArrowRight size={17} />
                </div>

              </div>

            </Link>
          ))}

        </div>

      </section>
    </PageIntro>
  );
}
