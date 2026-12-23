import { useEffect, useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import { clinicInfo, services } from "../data/clinicData";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  preferredDate: "",
  treatmentCategory: "",
  message: "",
  consent: false,
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "Contact Us | VitalMove Physiotherapy";
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const digits = formData.phone.replace(/\D/g, "");
    if (digits.length < 10) {
      nextErrors.phone = "Please enter a valid phone number (at least 10 digits).";
    }

    if (!formData.preferredDate) {
      nextErrors.preferredDate = "Please select a preferred appointment date.";
    }

    if (!formData.treatmentCategory) {
      nextErrors.treatmentCategory = "Please choose a treatment category.";
    }

    if (!formData.consent) {
      nextErrors.consent = "Please confirm privacy consent before submitting.";
    }

    return nextErrors;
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
    setIsSubmitting(true);

    // Demo-only client-side submission simulation
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData(initialForm);
    }, 600);
  };

  const inputBase =
    "mt-2 block min-h-[48px] w-full rounded-lg border bg-surface px-4 py-3 text-base text-text-main placeholder:text-text-muted/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

  return (
    <main className="bg-bg-main py-12 sm:py-16 lg:py-24">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Contact Us</p>
          <h1 className="mt-4 font-heading text-4xl font-bold leading-tight text-text-main sm:text-5xl">
            Let&apos;s start your recovery journey.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-text-muted sm:text-lg">
            Reach out with questions about our treatments or send an appointment
            enquiry using the form below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Clinic Information */}
          <aside className="space-y-8 lg:col-span-5">
            <div className="space-y-6 border-t border-border-subtle pt-8">
              <div className="flex gap-4">
                <MapPin className="mt-1 shrink-0 text-primary" size={20} aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-text-main">
                    Clinic Address
                  </h2>
                  <p className="mt-1 text-base text-text-muted">
                    {clinicInfo.address}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="mt-1 shrink-0 text-primary" size={20} aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-text-main">Phone</h2>
                  <p className="mt-1 text-base text-text-muted">
                    {clinicInfo.phone}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="mt-1 shrink-0 text-primary" size={20} aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-text-main">Email</h2>
                  <p className="mt-1 text-base text-text-muted">
                    {clinicInfo.email}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="mt-1 shrink-0 text-primary" size={20} aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-text-main">
                    Opening Hours
                  </h2>
                  <ul className="mt-2 space-y-1.5 text-sm text-text-muted sm:text-base">
                    {clinicInfo.hours.map((entry) => (
                      <li key={entry.day} className="flex justify-between gap-6">
                        <span>{entry.day}</span>
                        <span className="text-text-main">{entry.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface p-6">
              <h2 className="font-heading text-lg font-semibold text-text-main">
                Helpful appointment note
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                Please arrive 10 minutes early for your first assessment and
                wear comfortable clothing. This page uses placeholder clinic
                details for demonstration purposes.
              </p>
            </div>
          </aside>

          {/* Right Column: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-border-subtle bg-surface p-6 sm:p-8 lg:p-10">
              <h2 className="font-heading text-2xl font-semibold text-text-main">
                Appointment Enquiry Form
              </h2>
              <p className="mt-2 text-sm text-text-muted">
                Demo-only form: submitting validates your details in the browser
                and does not book a real appointment.
              </p>

              {submitted && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-lg border border-primary/30 bg-accent/60 p-4 text-sm text-text-main"
                >
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-primary"
                    size={18}
                    aria-hidden="true"
                  />
                  <p>
                    Thank you! Your demo enquiry passed validation. No backend
                    is connected, so no real appointment has been booked.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-text-main"
                  >
                    Full Name <span className="text-error">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    placeholder="Enter your full name"
                    className={`${inputBase} ${
                      errors.fullName ? "border-error" : "border-border-subtle"
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1.5 text-sm text-error">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-text-main"
                    >
                      Email Address <span className="text-error">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      placeholder="you@example.com"
                      className={`${inputBase} ${
                        errors.email ? "border-error" : "border-border-subtle"
                      }`}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-sm text-error">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-text-main"
                    >
                      Phone Number <span className="text-error">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      placeholder="10-digit phone number"
                      className={`${inputBase} ${
                        errors.phone ? "border-error" : "border-border-subtle"
                      }`}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1.5 text-sm text-error">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Preferred Date & Treatment Category */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block text-sm font-medium text-text-main"
                    >
                      Preferred Appointment Date <span className="text-error">*</span>
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={
                        errors.preferredDate ? "preferredDate-error" : undefined
                      }
                      className={`${inputBase} ${
                        errors.preferredDate
                          ? "border-error"
                          : "border-border-subtle"
                      }`}
                    />
                    {errors.preferredDate && (
                      <p
                        id="preferredDate-error"
                        className="mt-1.5 text-sm text-error"
                      >
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="treatmentCategory"
                      className="block text-sm font-medium text-text-main"
                    >
                      Treatment Category <span className="text-error">*</span>
                    </label>
                    <select
                      id="treatmentCategory"
                      name="treatmentCategory"
                      value={formData.treatmentCategory}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.treatmentCategory)}
                      aria-describedby={
                        errors.treatmentCategory
                          ? "treatmentCategory-error"
                          : undefined
                      }
                      className={`${inputBase} ${
                        errors.treatmentCategory
                          ? "border-error"
                          : "border-border-subtle"
                      }`}
                    >
                      <option value="">Select a category</option>
                      {services.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                    {errors.treatmentCategory && (
                      <p
                        id="treatmentCategory-error"
                        className="mt-1.5 text-sm text-error"
                      >
                        {errors.treatmentCategory}
                      </p>
                    )}
                  </div>
                </div>

                {/* Optional Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-text-main"
                  >
                    Message <span className="text-text-muted">(Optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share any helpful details about your symptoms or preferred time"
                    className={`${inputBase} border-border-subtle`}
                  />
                </div>

                {/* Privacy Consent */}
                <div>
                  <label className="flex items-start gap-3 text-sm text-text-muted">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={
                        errors.consent ? "consent-error" : undefined
                      }
                      className="mt-1 h-4 w-4 rounded border-border-subtle text-primary focus:ring-primary"
                    />
                    <span>
                      I understand this is a demo form and consent to my entered
                      information being validated locally in this browser.
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="consent-error" className="mt-1.5 text-sm text-error">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto"
                >
                  {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}

export default Contact;
