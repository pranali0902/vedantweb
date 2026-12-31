 
"use client";

import React, { useState } from "react";
import emailjs from "@emailjs/browser";


export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const templateParams = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      service: formData.get("service") as string,
      message: formData.get("message") as string,
    };

    try {
      await emailjs.send(
        "service_h17x3m6",
        "template_tbv6eex",
        templateParams,
        {
          publicKey: "Phb_5-SjrVDfDsofj",
        }
      );

      setStatus("Thank you! Your enquiry has been sent.");
      form.reset();

    } catch (error) {
      console.error("Email error:", error);
      setStatus("Unable to send your enquiry. Please try again.");

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section">

      <div className="contact-wrapper">

        <h1 className="contact-heading">
          
Let’s Build What’s Next For Your Business, Together
        </h1>

        <div className="contact-card">

          {/* LEFT CONTENT */}

          <div className="contact-left">

            <p>
                  With 18+ years of domain expertise, Vedant Soft Solutions Pvt. Ltd. is the trusted Tally, ERP & Cloud partner for 5,490+ businesses across India and 10 countries.
                  <br></br>
            Thane HQ: Office No. 413, Fenkin9 Business Park, Wagle Estate Road No. 9, Near Mulund Check Naka, Behind Satkar Grande Hotel, Thane (West) - 400604, Maharashtra
            <br></br>
Sales: +91 8655669996  ·  Customization: +91 7666196669  ·  Support: +91 7666-99-6668 / 022-4751 2320
<br></br>
Email: info@vedantsoft.in  ·  support@vedantsoft.in  ·  Hubs: Mumbai, Nagpur, Ahmedabad, Jaipur, Guwahati, Bengaluru
            </p>
             

          </div>

          {/* RIGHT FORM */}

          <div className="contact-right">

            <form onSubmit={handleSubmit}>

              <div className="input-row">

                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                />

              </div>

              <select name="service" defaultValue="" required>
                <option value="" disabled>
                  Select Type Of Enquiry
                </option>

                <option>AMC</option>
                <option>Implementation</option>
                <option>Web Development</option>
                <option>Tally Customization</option>
                <option>Tally Solutions</option>
                <option>Zoho Solutions</option>
                <option>Cloud Services</option>
                <option>Udaan CRM</option>
                <option>HRMS</option>
                <option>SAP Business One</option>

              </select>

              <textarea
                name="message"
                rows={4}
                placeholder="How can we help you?"
                required
              />

              <div className="consent-options">

                <label className="consent-label">

                  <input
                    type="checkbox"
                    name="privacyConsent"
                    required
                  />

                  <span>
                    I agree to share my information with
                    Vedantsoft and understand it will be used
                    as described in its{" "}
                    <a href="/privacy-policy">
                      Privacy Policy
                    </a>.
                  </span>

                </label>

                <label className="consent-label">

                  <input
                    type="checkbox"
                    name="marketingConsent"
                  />

                  <span>
                    I agree to receive communication from
                    Vedantsoft.
                  </span>

                </label>

              </div>

              <button
                type="submit"
                className="contact-submit"
                disabled={loading}
              >
                {loading
                  ? "Sending..."
                  : "Start the Conversation  →"}
              </button>

              {status && (
                <p className="form-status">
                  {status}
                </p>
              )}

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}
