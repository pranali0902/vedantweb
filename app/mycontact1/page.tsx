"use client";
import React, { useState } from "react";
import emailjs from "@emailjs/browser";
 
 
export default function Contact() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    enquiry: "",
    consent: false,
    communication: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!formData.consent) {
      setStatus("Please agree to the privacy policy.");
      return;
    }

    setLoading(true);
    setStatus("");

    const form = e.currentTarget;

    const templateParams = {
      name: formData.fullName,
      email: formData.email,
      company: formData.company,
      service: formData.enquiry,
      message: message,
      consent: formData.consent ? "Yes" : "No",
      communication: formData.communication ? "Yes" : "No",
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
      setFormData({
        fullName: "",
        email: "",
        company: "",
        enquiry: "",
        consent: false,
        communication: false,
      });
      setMessage("");

    } catch (error) {
      console.error("Email error:", error);
      setStatus("Unable to send your enquiry. Please try again.");

    } finally {
      setLoading(false);
    }
  };

  return (
      
    <section className="contact-sectionp">
      <div className="contact-container">

        {/* Left Content */}
        <div className="contact-content">
          <h1>
            We Are <span>VedantSoft.</span>
            <br />
            Turning Ideas Into
            <br />
            <span>Digital Excellence.</span>
          </h1>

          <p>
             We transform ideas into powerful digital solutions through innovation,
  technology, and creativity.
          </p>
        </div>

        {/* Contact Form */}
        <div className="contact-form-wrapper">
          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Jane Smith"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Company *</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Type of enquiry *</label>
                <select
                  name="enquiry"
                  value={formData.enquiry}
                  onChange={handleChange}
                  required
                >
                    <option value=""> Select</option>
                  <option value="">AMC</option>
                  <option value="General Enquiry">Implementation</option>
                  <option value="Business Partnership">
                    Web Development
                  </option>
                  <option value="Media Enquiry">Tally Customization</option>
                  <option value="Careers">Tally Solutions</option>
                  <option value="Other">Zoho Solutions</option>
                  <option>Cloud Services</option>
                <option value="">Udaan CRM</option>
                <option value="">HRMS</option>
                <option value="">SAP Business One</option>
                </select>

                 

              </div>

            </div>

            {/* Message */}
            <div className="form-group message-group">
              <label>Your Message *</label>

              <textarea
                name="message"
                placeholder="Tell us about your goals or challenges..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={500}
                required
              />

              <div className="character-count">
                {message.length}/500 characters
              </div>
            </div>

            {/* Consent */}
            <div className="checkbox-group">

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  required
                />

                <span>
                  I agree to share my information with Indegene and
                  understand it will be used as described in its{" "}
                  <a href="/privacy-policy">Privacy Policy</a>.
                </span>
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="communication"
                  checked={formData.communication}
                  onChange={handleChange}
                />

                <span>
                  I agree to receive communication from Indegene.
                </span>
              </label>

            </div>

            {/* Status Message */}
            {status && (
              <p className="form-status" role="status">
                {status}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="submit-button"
              disabled={loading}
            >
              {loading ? "Sending..." : "Submit"}
              {!loading && <span>↗</span>}
            </button>

          </form>
        </div>
 
      </div>
      
     
 

    </section>
     
  );
}
