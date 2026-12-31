 
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import SectionNavbar, {
  NavItem,
} from "@/components/sectionnav";

import ZohoCarousel from "@/components/ZohoCarousel";
import { secondFeatures } from "@/data/zohoFeatures";
 import MyContact1 from "@/app/mycontact1/page";

import "./zohoven.css";

const inventoryNavItems: NavItem[] = [
  { label: "Overview", id: "inventory-overview" },
  { label: "Features", id: "inventory-features" },
  { label: "Benefits", id: "inventory-benefits" },
  { label: "Enquiry", id: "inventory-enquiry" },
];

export default function ZohoInventoryPage() {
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
      {/* PAGE LOADER */}
      {loading && (
        <div className="about-transition">
          <div className="about-box about-box-blue"></div>
          <div className="about-box about-box-cyan"></div>
          <div className="about-box about-box-pink"></div>
        </div>
      )}

      <main className="inventory-page">

        {/* HERO SECTION */}
        <section className="inventory-hero">
          <div className="inventory-hero-dots"></div>

          <div className="inventory-hero-content">
            <p className="inventory-breadcrumb">
              HOME / PRODUCTS / ZOHO INVENTORY
            </p>

            <h1>
              ZOHO
              <br />
              <span>INVENTORY.</span>
            </h1>

            <h3>
              Smart Inventory Management Software.
            </h3>

            <p className="inventory-hero-description">
              Manage orders, track inventory, handle GST billing
              and manage warehouses with Zoho Inventory.
            </p>

            <div className="inventory-hero-actions">
              <a href="#inventory-overview">
                Explore Zoho Inventory →
              </a>
            </div>
          </div>
        </section>

        {/* SECTION NAVBAR */}
        <div className="inventory-searchbar">
          <SectionNavbar items={inventoryNavItems} />
        </div>

        {/* OVERVIEW SECTION */}
        <section
          id="inventory-overview"
          className="inventory-overview-section"
        >
          <div className="inventory-overview-container">

            <div className="inventory-overview-text">
              <h2>
                 What is Zoho Inventory?
              </h2>

              <p>
               Zoho Inventory is a cloud-based inventory and order management platform from Zoho that helps businesses track stock, fulfill orders, and sell across multiple channels. It’s built mainly for small and mid-sized product sellers—like e-commerce brands, wholesalers, and distributors—who need more structure than spreadsheets without adopting a full ERP.
              </p>
            </div>

            <div className="inventory-overview-image">
              <img
                src="/images/zoho-inventory.png"
                alt="Zoho Inventory Software"
              />
            </div>

          </div>
        </section>

        {/* FEATURES SECTION */}
        <section
          id="inventory-features"
          className="inventory-features-section"
        >
          <ZohoCarousel
            heading="From MSMEs to large-scale corporations, Zoho Inventory supports all businesses"
            features={secondFeatures}
          />
        </section>

        {/* BENEFITS SECTION */}
        
<section
  id="inventory-benefits"
  className="inventory-benefits-section"
>
  <div className="inventory-benefits-heading">
    <h2>Benefits of Zoho Inventory</h2>
    <p>
      Simplify your inventory operations and grow your business.
    </p>
  </div>

  <div className="inventory-benefits-grid">

    {/* CARD 1 */}
    <div className="inventory-benefit-card">
      <div className="inventory-card-heading">
        <span className="inventory-icon orange">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2 22 7.5V17L12 22 2 17V7.5L12 2Zm0 4L6 9.2v5.6l6 3.2 6-3.2V9.2L12 6Z"/>
            <circle cx="12" cy="12" r="2.5"/>
          </svg>
        </span>
        <h3>Order management</h3>
      </div>
      <p>
        Handle all your sales and purchases activities, manage invoices
        and bills, and track payments. Zoho Inventory also helps you
        monitor packages and shipments to keep your deliveries on time.
      </p>
      <a href="#inventory-enquiry">Learn More →</a>
    </div>

    {/* CARD 2 */}
    <div className="inventory-benefit-card">
      <div className="inventory-card-heading">
        <span className="inventory-icon coral">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M2 10 12 3l10 7v2H2v-2Zm2 4h16v7H4v-7Zm3 2v3h2v-3H7Zm8 0v3h2v-3h-2Z"/>
          </svg>
        </span>
        <h3>Warehouse management</h3>
      </div>
      <p>
        You can control your stock in different warehouses or godowns
        centrally from Zoho Inventory. Track item movements, transfer
        items within warehouses, and generate warehouse-specific reports.
      </p>
      <a href="#inventory-enquiry">Learn More →</a>
    </div>

    {/* CARD 3 */}
    <div className="inventory-benefit-card">
      <div className="inventory-card-heading">
        <span className="inventory-icon coral">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 7h18v3H3V7Zm2 5h14v9H5v-9Zm2 2v5h2v-5H7Zm4 0v5h2v-5h-2Zm4 0v5h2v-5h-2Z"/>
            <path d="M7 3h10v3H7z"/>
          </svg>
        </span>
        <h3>Barcode scanning</h3>
      </div>
      <p>
        Zoho Inventory is compatible with different types of barcode
        scanners which makes it easy to set up a barcode system and
        add SKUs, serial and batch numbers, and items to orders.
      </p>
      <a href="#inventory-enquiry">Learn More →</a>
    </div>

    {/* CARD 4 */}
    <div className="inventory-benefit-card">
      <div className="inventory-card-heading">
        <span className="inventory-icon purple">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 2h4v5h5v4h-5v5h-4v-5H5V7h5V2Z"/>
            <path d="M18 15h4v4h-4v-4ZM2 15h4v4H2v-4Z"/>
          </svg>
        </span>
        <h3>Integrations</h3>
      </div>
      <p>
        Sell on Shopify or Etsy, integrate with Zoho CRM and Zoho Books,
        and receive payments online via Zoho Payments or Razorpay.
      </p>
      <a href="#inventory-enquiry">Learn More →</a>
    </div>

    {/* CARD 5 */}
    <div className="inventory-benefit-card">
      <div className="inventory-card-heading">
        <span className="inventory-icon blue">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 3h16v18H4V3Zm3 3v2h10V6H7Zm0 5v2h2v-2H7Zm4 0v2h6v-2h-6Zm-4 4v2h2v-2H7Zm4 0v2h6v-2h-6Z"/>
          </svg>
        </span>
        <h3>Reports</h3>
      </div>
      <p>
        Know your inventory aging, vendor payments, sales details and
        inventory valuation from a range of reports which can be
        generated, downloaded and shared easily.
      </p>
      <a href="#inventory-enquiry">Learn More →</a>
    </div>

    {/* CARD 6 */}
    <div className="inventory-benefit-card">
      <div className="inventory-card-heading">
        <span className="inventory-icon orange">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 4h18v16H3V4Zm3 3v10h12V7H6Z"/>
            <path d="m8 13 2-2 2 2 3-4 2 2v3H8v-1Z"/>
          </svg>
        </span>
        <h3>Inventory tracking</h3>
      </div>
      <p>
        You can keep track of spare parts, saleable items, and even
        expiry dates with the serial and batch tracking feature
        of Zoho Inventory.
      </p>
      <a href="#inventory-enquiry">Learn More →</a>
    </div>

  </div>
</section>


        {/* CONTACT SECTION */}
        <section
          id="inventory-enquiry"
          className="inventory-enquiry-section"
        >
          <MyContact1 />
        </section>

      </main>
    </>
  );
}
