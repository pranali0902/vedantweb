
import Link from "next/link";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram
} from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>Tally & Cloud</h3>
          <Link href="/tallyprime">Tallyprime</Link>
          <Link href="/tallyserver">Tallyserver</Link>
          <Link href="/tss">Why new TSS</Link>
          <Link href="/tally-on-cloud ">Tally-On-Cloud</Link>
          <Link href="/ "> </Link>
          <Link href="/ "> </Link>
         
        </div>

        <div>
           <h3>Products & ERP</h3>
          <Link href="/zoho1">Zoho Books</Link>
          <Link href="/zoho2 ">Zoho Payroll</Link>
          <Link href="/zohoin ">Zoho Invoice</Link>
          <Link href="/zohoven ">Zoho Inventory</Link>
          <Link href="/backup ">Cloud Backup</Link>
          <Link href="/sap ">SAP Business One</Link>
          <Link href="/marg">Busy & Marg ERP </Link>
          <Link href="/vyapar"> SourcePro ERP& Vyapar</Link>
          <Link href="/spine">HRMS,HRIS & Payroll </Link>
        </div>

        <div>
          <h3>Services & Portals</h3>
          <Link href="/services/tally-amc">AMC/ASC</Link>
          <Link href="/services/corporate-training ">Corporate Training</Link>
          <Link href="/web ">Implementation & Web Dev</Link>
          <Link href="/services/customization ">Tally Customization</Link> 
          <h3>Help Desk</h3>
          <Link href="https://vedcrm.vedantsoft.in/authentication/login">Client Login</Link>
          <Link href="https://vedcrm.vedantsoft.in/knowledge-base">Knowledge_Base</Link>
          <Link href="https://www.vedantsoft.in/gst-calculator/gst.html">GST calculator</Link>

        </div>

        <div>
           <h3>Company</h3>
           <Link href="/who-we-are">About Us</Link>
           <Link href="/who-we-are#mission">Mission,Vision& values</Link>
           <Link href="/testimonials">Testimonials</Link>
           <Link href="/testimonials#happy-clients">Happy Clients</Link>
           <Link href="/mycontact">Contact Us</Link>

        </div>
      </div>

      
<div className="footer-bottom container">

  <span>
    © 2026 Vedant Soft Solutions Pvt. Ltd. — All rights reserved
  </span>

  <span>GSTIN: 27AAFCV9389P1Z3</span>

   <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=info@vedantsoft.in"
  target="_blank"
  rel="noopener noreferrer"
>
  info@vedantsoft.in
</a>
<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=support@vedantsoft.in"
  target="_blank"
  rel="noopener noreferrer"
>
  support@vedantsoft.in
</a>

  <span>(+91) 7666-99-6668</span>

  {/* SOCIAL MEDIA LINKS */}
  <div className="footer-social">

    <a
      href="https://www.facebook.com/YOUR_PAGE"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Facebook"
    >
      <FaFacebookF />
    </a>

    <a
      href="https://www.youtube.com/@YOUR_CHANNEL"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="YouTube"
    >
      <FaYoutube />
    </a>

    <a
      href="https://www.instagram.com/YOUR_PAGE"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram"
    >
      <FaInstagram />
    </a>

  </div>

</div>

    </footer>
  );
}
