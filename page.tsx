
import {
  MapPin, Phone, Mail, Clock
} from "lucide-react";

export default function Contact() {
  return (
    <>
    
      <section className="inner-hero">
        <div className="container">
          <span className="eyebrow">CONTACT US</span>
          <h1>Let's start a conversation.</h1>
          <p>
            Tell us about your business requirements.
            Our team will help you find the right solution.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container contact-grid">
          <div className="contact-details">
            <h2>We'd love to hear from you.</h2>

          </div>

          <form className="contact-form" action="mailto:info@vedantsoft.in" method="post" encType="text/plain">
            <span className="eyebrow">GET IN TOUCH</span>
            <h2>How can we help?</h2>

            <label>Name</label>
            <input name="name" placeholder="Your full name" required />

            <label>Email</label>
            <input name="email" type="email" placeholder="Your email address" required />

            <label>Phone</label>
            <input name="phone" type="tel" placeholder="Your phone number" />

            <label>Service interested in</label>
            <select name="service" defaultValue="">
              <option value="" disabled>Select a service</option>
              <option>Tally Solutions</option>
              <option>Zoho Solutions</option>
              <option>Cloud Services</option>
              <option>Udaan CRM</option>
              <option>HRMS</option>
              <option>SAP Business One</option>
              <option>Customization</option>
            </select>

            <label>Message</label>
            <textarea
              name="message"
              rows={5}
              placeholder="Tell us about your requirements"
              required
            />

            <button type="submit" className="primary-btn">
              Send enquiry
            </button>

            <p className="form-note">
              Production deployment should connect this form
              to a secure email/API service.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
