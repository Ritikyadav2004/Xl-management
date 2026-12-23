import { useState } from "react";
import SectionHeading from "../components/SectionHeading";
import { clinicInfo } from "../data/clinicData";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  enquiryType: "general",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your full name.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (phoneDigits.length !== 10) {
      newErrors.phone = "Please enter a valid 10-digit phone number.";
    }

    if (formData.message.trim().length < 10) {
      newErrors.message = "Message should be at least 10 characters.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setFormData(initialForm);
  };

  return (
    <main>
      <section>
        <SectionHeading
          title="Contact Us"
          subtitle="Send us a message or request an appointment enquiry."
        />

        {/* Contact Details */}
        <div>
          <h3>Clinic Details</h3>
          <p>
            <strong>Address:</strong> {clinicInfo.address}
          </p>
          <p>
            <strong>Phone:</strong> {clinicInfo.phone}
          </p>
          <p>
            <strong>Email:</strong> {clinicInfo.email}
          </p>
          <p>
            <strong>Hours:</strong> {clinicInfo.hours}
          </p>

          <h4>Follow Us</h4>
          <ul>
            <li>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                Facebook
              </a>
            </li>
            <li>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <div>
          <h3>Send a Message</h3>

          {submitted && (
            <p role="alert">
              Thank you! Your enquiry has been received. Our team will contact
              you soon.
            </p>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
              />
              {errors.name && <p>{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
              {errors.email && <p>{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
              />
              {errors.phone && <p>{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="enquiryType">Enquiry Type</label>
              <select
                id="enquiryType"
                name="enquiryType"
                value={formData.enquiryType}
                onChange={handleChange}
              >
                <option value="general">General Enquiry</option>
                <option value="appointment">Appointment Booking</option>
              </select>
            </div>

            <div>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your pain or preferred appointment time"
              />
              {errors.message && <p>{errors.message}</p>}
            </div>

            <button type="submit">Submit Enquiry</button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;