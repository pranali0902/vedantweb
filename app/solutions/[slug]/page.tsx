
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
 
import { products, servicePages } from "@/data/product";

const solutions = { ...products, ...servicePages };
type ProductSlug = keyof typeof solutions;

export function generateStaticParams() {
  return Object.keys(solutions).map((slug) => ({
    slug,
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!Object.hasOwn(solutions, slug)) {
    notFound();
  }

  const product = solutions[slug as ProductSlug];

  return (
    <>
      <section className="product-hero">
        <div className="container">
          <Link href="/what-we-offer" className="product-back">
            <ArrowLeft size={17} />
            Back to Solutions
          </Link>

          

          <h1>
            {product.name}
            <span>.</span>
          </h1>

          <h2>{product.subtitle}</h2>
          

          <p>{product.description}</p>

          <Link href="/contact" className="product-btn">
            {product.button}
            <ArrowUpRight size={18} />
          </Link>
        </div>
        
<div className="product-hero-image">
  <img
    src={product.image}
    alt={product.name}
  />
</div>
       
      </section>

      
<section className="product-features">
  <div className="container">

    <div className="product-section-heading">
      <h2>What's New</h2>
      <p>
        Explore the latest updates, features and solutions.
      </p>
    </div>

    <div className="whats-new-grid">

      {/* CARD 1 */}
      <article className="whats-new-card">
        <div className="whats-new-image">
          <img
            src="/card1.svg"
            alt="TallyPrime Update"
          />
        </div>

        <div className="whats-new-content">
         
          <h3>TallyPrime Latest Version</h3>
          <p>
            Get all key insights in visual format at one place with all-new reports dashboard
          </p>

          
        </div>
      </article>

      {/* CARD 2 */}
      <article className="whats-new-card">
        <div className="whats-new-image">
          <img
            src="/card2.svg"
            alt="GST Updates"
          />
        </div>

        <div className="whats-new-content">
          
          <h3>GST & Accounting Updates</h3>
          <p>
            Print UDYAM registration number and simplify payment management in compliance with the MSME rule
          </p>

         
        </div>
      </article>

      {/* CARD 3 */}
      <article className="whats-new-card">
        <div className="whats-new-image">
          <img
            src="/card3.svg"
            alt="Cloud Solutions"
          />
        </div>

        <div className="whats-new-content">
         
          <h3>Business on Cloud</h3>
          <p>
            Seamlessly import data from Excel to TallyPrime in a few seconds
          </p>

          
        </div>
      </article>
       </div>
       
      
<div className="container">
      <div className="product-section-heading">
      <h2>Do more with TallyPrime</h2>
    </div>

    <div className="whats-new-grid">

      <div className="whats-new-item">
        <div className="whats-new-image">
          <img src="/img1.svg" alt="Tally Update" />
        </div>
         
         
        <p>Generate digi
          
           signed GST compliant e-invoices with QR code easily</p>
         
      </div>

      <div className="whats-new-item">
        <div className="whats-new-image">
          <img src="/img2.svg" alt="GST Updates" />
        </div>
         
        
        <p>Save crucial time with pre-designed ledgers and stock groups</p>
        
      </div>

      <div className="whats-new-item">
        <div className="whats-new-image">
          <img src="/img3.svg" alt="Cloud Solutions" />
        </div>
        
        <p>Import GSTR-2A/2B statement to automatically reconcile and flag mismatches in TallyPrime</p>
         
      </div>
      <div className="whats-new-item">
        <div className="whats-new-image">
          <img src="/img4.svg" alt="Cloud Solutions" />
        </div>
        
        <p>Securely access your business data anytime, anywhere using a web browser</p>
         
      </div>
      <div className="whats-new-item">
        <div className="whats-new-image">
          <img src="/img5.svg" alt="Cloud Solutions" />
        </div>
        
        <p>Get critical business information at your fingertips with powerful and personalised business reports</p>
         
      </div>
      <div className="whats-new-item">
        <div className="whats-new-image">
          <img src="/img6.svg" alt="Cloud Solutions" />
        </div>
        
        <p>Stay on top of compliance with Tally’s accurate GST filing capabilities</p>
         
      </div>
      <div className="whats-new-item">
        <div className="whats-new-image">
          <img src="/img7.svg" alt="Cloud Solutions" />
        </div>
        
        <p>Automatically reconcile your books of accounts with your bank statements</p>
         
      </div>
      <div className="whats-new-item">
        <div className="whats-new-image">
          <img src="/img8.svg" alt="Cloud Solutions" />
        </div>
        
        <p>Stay on top of your inventory with reports such as stock ageing analysis, movement analysis, reorder levels and more</p>
         
      </div>
      <div className="whats-new-item">
        <div className="whats-new-image">
          <img src="/img9.svg" alt="Cloud Solutions" />
        </div>
        
        <p>With the new 'Go To' feature, you can move from an invoice creation screen to any report, and come back to where you started - without losing data or progress</p>
         
      </div>

    </div>
</div>
    </div>
 
</section>


      <section className="product-services">
        <div className="container product-services-layout">
           
        </div>
      </section>

      <section className="product-benefits">
        <div className="container">
           
        </div>
      </section>

      
      
    </>
  );
}
