 
"use client";

import { useEffect, useState } from "react";
import "./marg.css";

export default function TallyOnCloud() {
  const [loading, setLoading] = useState(true);

  // OPENING LOADER
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="marg-page">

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
                HOME / PRODUCTS / MARG ERP
              </p>

              <h1>
                <span>MARG ERP</span>
              </h1>

              <h3>
                Access Your Business Anytime, Anywhere
              </h3>

              <p className="tss-hero-description">
                Simplify your business operations with
                Marg ERP. Manage billing, accounting,
                inventory, GST and business reporting
                through one powerful ERP solution.
              </p>

              <div className="tss-hero-actions">
                <a href="#marg-features">
                  Explore Features →
                </a>
              </div>

            </div>

          </section>


          {/* MARG ERP FEATURES SECTION */}
          <section
            className="product-features1"
            id="marg-features"
          >

            <div className="container">

              <div className="server-heading">

                <h2>
                  We make Bookstore GST Billing & filing easy with MargERP9
                </h2>

                <p>
                  Marg® ERP is a GST-ready inventory & accounting
                  software that helps you generate invoices easily,
                  manage your accounts, reconcile bank transactions,
                  track inventory accurately, generate thousands of
                  reports & MIS, and file GST returns effortlessly.
                </p>

                <h2>Features at a glance</h2>

              </div>


              <div className="whats-new-grid">

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud1.svg" alt="Sales Analysis" />
                  </div>
                  <h2>Sales Analysis on Google Map</h2>
                  <p>
                    Track your sales through Google Satellite Map;
                    filter data by date, route, company and salesman.
                    Find new customers and grow your business.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud2.svg" alt="Auto Cloud Backup" />
                  </div>
                  <h2>Auto-Cloud Backup</h2>
                  <p>
                    Upload data online and directly store it in
                    Google Drive or OneDrive. Access data from
                    anywhere and restore backups when required.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud3.svg" alt="Data Security" />
                  </div>
                  <h2>Data Security</h2>
                  <p>
                    Copy protection with directory, hard disk
                    and server protection with data restore password.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud4.png" alt="Easy Billing" />
                  </div>
                  <h2>Easy & Fast Billing</h2>
                  <p>
                    Generate batch-wise invoices with detailed
                    information about different businesses.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud5.svg" alt="Inventory" />
                  </div>
                  <h2>Inventory</h2>
                  <p>
                    Manage inventory levels, set reorder points
                    to replenish stock and prevent losses due to expiry.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud6.svg" alt="GST Filing" />
                  </div>
                  <h2>GST Filing</h2>
                  <p>
                    Push transactions into the GST portal and
                    directly file returns from Marg ERP.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud7.png" alt="Bank Reconciliation" />
                  </div>
                  <h2>Auto-Bank Reconciliation</h2>
                  <p>
                    Avail online banking options with ICICI Bank
                    and auto-bank reconciliation with 140+ banks.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud8.png" alt="Import Purchase" />
                  </div>
                  <h2>Import Purchase</h2>
                  <p>
                    Import purchases from Excel or CSV formats
                    to save time with accuracy.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud9.png" alt="Reporting" />
                  </div>
                  <h2>Reporting</h2>
                  <p>
                    Stay on top of your finances with powerful
                    sales, purchase, inventory and accounting reports.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud9.png" alt="Barcode Management" />
                  </div>
                  <h2>Barcode Management</h2>
                  <p>
                    Encode and centralize product information
                    in barcodes to track products quickly and accurately.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud9.png" alt="Cashier Management" />
                  </div>
                  <h2>Cashier and Home Delivery</h2>
                  <p>
                    Cashier management and home delivery features
                    give you better control over your business.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud9.png" alt="Expiry Management" />
                  </div>
                  <h2>Expiry Management</h2>
                  <p>
                    Track expiry dates and return products
                    to suppliers before they expire.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud9.png" alt="E-Way Bill" />
                  </div>
                  <h2>E-Way Bill</h2>
                  <p>
                    Generate E-Way Bills after registering
                    on the GST portal and manage related processes.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud9.png" alt="E-Invoicing" />
                  </div>
                  <h2>E-Invoicing</h2>
                  <p>
                    Electronically upload B2B invoices,
                    export invoices and credit or debit notes
                    through the common GST portal.
                  </p>
                </div>

                <div className="whats-new-item">
                  <div className="whats-new-image">
                    <img src="/cloud9.png" alt="Order Calling" />
                  </div>
                  <h2>Order Calling</h2>
                  <p>
                    Eliminate the need to type customer contact
                    numbers to place calls and receive orders
                    by scanning the QR code.
                  </p>
                </div>

              </div>

            </div>

          </section>

        </>
      )}

    </main>
  );
}
