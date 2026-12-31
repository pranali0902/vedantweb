  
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
 
 import "./zohoin.css";
 
 const zohoNavItems: NavItem[] = [
   { label: "Zoho Invoice", id: "zoho-overview" },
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
         <span>INVOICE.</span>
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
           Explore Zoho Invoice →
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
       <h2>What is Zoho Invoice?</h2>
 
       <p>
        Zoho Invoice is a free online tool that helps small businesses, freelancers, and shop owners make bills (invoices), track payments, and manage basic client work. In India, it also supports GST billing and local payment options.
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
                 heading="Why choose Zoho Invoice?"
                 features={features}
               />
             </section>
 
             {/* BENEFITS SECTION */}
 
              
 <section
   id="zoho-benefits"
   className="zoho-detail-section zoho-benefits-section"
 >
   <div className="zoho-benefits-heading">
     <h2>Benefits of Zoho Invoice</h2>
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
  <rect x="3" y="5" width="18" height="14" rx="2"
    stroke="currentColor" strokeWidth="2" />
  <path d="M3 10H21" stroke="currentColor" strokeWidth="2" />
  <path d="M7 15H11" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" />
</svg>

         </div>
       </div>
 
       <h3>Payments</h3>
       <p>
         Pick the payment gateway that suits you and 
         start collecting payments online, on time. 
       </p>
 
        
     </div>
 
     {/* Card 2 */}
     <div className="zoho-benefit-card">
       <div className="zoho-benefit-icon-bg">
         <div className="zoho-benefit-icon black">
           
<svg viewBox="0 0 24 24" fill="none">
  <path d="M6 3L8 5L10 3L12 5L14 3L16 5L18 3V21L16 19L14 21L12 19L10 21L8 19L6 21V3Z"
    stroke="currentColor" strokeWidth="2"
    strokeLinejoin="round" />
  <path d="M9 9H15M9 13H15M9 17H12"
    stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" />
</svg>

         </div>
       </div>
 
       <h3>Expenses</h3>
       <p>
        Staying on top of your expenses is crucial to running a strong business. With Zoho Invoice, it's simpler than ever to track your reimbursable expenses and bill your clients right away.
       </p>
 
        
     </div>
 
     {/* Card 3 */}
     <div className="zoho-benefit-card">
       <div className="zoho-benefit-icon-bg">
         <div className="zoho-benefit-icon yellow">
           
<svg viewBox="0 0 24 24" fill="none">
  <path d="M6 3H15L19 7V21H6V3Z"
    stroke="currentColor" strokeWidth="2"
    strokeLinejoin="round" />
  <path d="M14 3V8H19M9 12H16M9 16H16"
    stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" />
</svg>

         </div>
       </div>
 
       <h3>Invoicing</h3>
       <p>
         With Zoho Invoice, creating and sending invoices is a matter of a few clicks.
       </p>
 
        
     </div>
 
     {/* Card 4 */}
     <div className="zoho-benefit-card">
       <div className="zoho-benefit-icon-bg">
         <div className="zoho-benefit-icon blue">
           
<svg viewBox="0 0 24 24" fill="none">
  <path d="M4 5H11V12H6L4 16V5Z"
    stroke="currentColor" strokeWidth="2"
    strokeLinejoin="round" />
  <path d="M13 5H20V12H15L13 16V5Z"
    stroke="currentColor" strokeWidth="2"
    strokeLinejoin="round" />
</svg>

         </div>
       </div>
 
       <h3>Quotes</h3>
       <p>
         Give your customers a rough overview of prices, discounts, terms and conditions, and more with professional quotes in Zoho Invoice.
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
 