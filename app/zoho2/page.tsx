  
 "use client";
 
 import { useEffect, useState } from "react";
 import { usePathname } from "next/navigation";
 
 import SectionNavbar, {
   NavItem,
 } from "@/components/sectionnav";
 
 import ZohoCarousel from "@/components/ZohoCarousel";
 import { secondFeatures } from "@/data/zohoFeatures";
  import MyContact1 from "@/app/mycontact1/page";
 
 import "./zoho2.css";
 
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
               HOME / PRODUCTS / ZOHO PAYROLL
             </p>
 
             <h1>
               ZOHO
               <br />
               <span>PAYROLL.</span>
             </h1>
 
             <h3>
               Smart Payroll Management Software.
             </h3>
 
             <p className="inventory-hero-description">
               Manage orders, track inventory, handle GST billing
               and manage warehouses with Zoho Inventory.
             </p>
 
             <div className="inventory-hero-actions">
               <a href="#inventory-overview">
                 Explore Zoho Payroll →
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
                  What is Zoho Payroll?
               </h2>
 
               <p>Zoho Payroll is a cloud-based payroll management solution designed to help businesses automate and streamline their payroll processes. It assists organisations in managing employee compensation, statutory deductions, and compliance requirements. Whether you are a small business or a growing enterprise, Zoho Payroll offers a reliable and user-friendly platform to simplify payroll management and reduce administrative workload.

Zoho Payroll not only automates salary calculations but also facilitates the automatic generation and distribution of payslips. Additionally, employees have access to a self-service portal and a mobile app.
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
     <h2>Benefits of Zoho Payroll</h2>
     <p>
      Payroll made easy, scalable and auto-compliant
     </p>
   </div>
 
   <div className="inventory-benefits-grid">
 
     {/* CARD 1 */}
     <div className="inventory-benefit-card">
       <div className="inventory-card-heading">
          
         <h3>Define flexible payment schedules</h3>
       </div>
       <p>
          Create payroll schedules that fit your workflow, adjusting for weekends, holidays, and workdays to keep payments accurate and on time.
       </p>
       <a href="#inventory-enquiry">Learn More →</a>
     </div>
 
     {/* CARD 2 */}
     <div className="inventory-benefit-card">
       <div className="inventory-card-heading">
          
         <h3>Customise salary components</h3>
       </div>
       <p>
         Easily add salary components, allowances, or deductions to a pay run to ensure accurate payroll processing.
       </p>
       <a href="#inventory-enquiry">Learn More →</a>
     </div>
 
     {/* CARD 3 */}
     <div className="inventory-benefit-card">
       <div className="inventory-card-heading">
          
         <h3>Skip salary for employees</h3>
       </div>
       <p>
         Temporarily skip payroll for employees on extended leave or those ineligible, keeping future payments uninterrupted.
       </p>
       <a href="#inventory-enquiry">Learn More →</a>
     </div>
 
     {/* CARD 4 */}
     <div className="inventory-benefit-card">
       <div className="inventory-card-heading">
          
         <h3>Revise salary for rewarding employees</h3>
       </div>
       <p>
        Keep payroll up-to-date after appraisals or mid-year reviews, reflecting employee growth and maintaining accurate tax calculations while boosting your team.
       </p>
       <a href="#inventory-enquiry">Learn More →</a>
     </div>
 
     {/* CARD 5 */}
     <div className="inventory-benefit-card">
       <div className="inventory-card-heading">
          
         <h3>Offer flexible payment modes</h3>
       </div>
       <p>
         Manage salary payments through multiple modes, including cash, cheque, or bank transfers, without juggling separate systems or processes.
       </p>
       <a href="#inventory-enquiry">Learn More →</a>
     </div>
 
     {/* CARD 6 */}
     <div className="inventory-benefit-card">
       <div className="inventory-card-heading">
          
         <h3>Pay outside regular cycles</h3>
       </div>
       <p>
         Quickly manage salary revisions, onboarding, and pending payments, and contractor payouts with off-cycle payroll for hassle-free, timely pay.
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
 