import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import {
  clinicInfo,
  services,
  approaches,
  experts,
  facilities,
  whyChooseUs,
} from "../data/clinicData";

function About() {
  return (
    <main>
      {/* Detailed Introduction */}
      <section>
        <SectionHeading
          title={`About ${clinicInfo.name}`}
          subtitle="Helping patients regain strength, confidence, and pain-free movement."
        />
        <p>
          Founded with a patient-first mindset, {clinicInfo.name} offers
          personalized physiotherapy and rehabilitation services. We focus on
          finding the root cause of pain instead of just treating short-term
          symptoms.
        </p>
      </section>

      {/* Mission & Vision */}
      <section>
        <div>
          <h3>Our Mission</h3>
          <p>
            To deliver honest, effective, and accessible physiotherapy care that
            improves everyday mobility and quality of life.
          </p>
        </div>
        <div>
          <h3>Our Vision</h3>
          <p>
            To be a trusted rehabilitation center known for clinical expertise,
            compassionate care, and lasting patient recovery.
          </p>
        </div>
      </section>

      {/* Experience & Expertise */}
      <section>
        <SectionHeading title="Experience & Expertise" />
        <p>
          Our team brings over 20 years of combined clinical experience across
          orthopedics, sports injuries, post-operative rehab, and neurological
          physiotherapy.
        </p>
      </section>

      {/* Detailed Services */}
      <section>
        <SectionHeading title="Services & Specializations" />
        <div>
          {services.map((service) => (
            <article key={service.id}>
              <h3>{service.title}</h3>
              <p>{service.details}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Treatment Methods */}
      <section>
        <SectionHeading title="Rehabilitation Approach" />
        <div>
          {approaches.map((item) => (
            <article key={item.id}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Physiotherapist Profiles */}
      <section>
        <SectionHeading title="Our Physiotherapy Team" />
        <div>
          {experts.map((expert) => (
            <article key={expert.id}>
              <h3>{expert.name}</h3>
              <p>
                <strong>{expert.role}</strong> — {expert.qualification}
              </p>
              <p>{expert.bio}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section>
        <SectionHeading title="Why Choose Us" />
        <ul>
          {whyChooseUs.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </section>

      {/* Facilities */}
      <section>
        <SectionHeading title="Facilities & Patient Care" />
        <ul>
          {facilities.map((facility, index) => (
            <li key={index}>{facility}</li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section>
        <h2>Have Questions or Need an Assessment?</h2>
        <p>Reach out to our team for appointments or treatment enquiries.</p>
        <Link to="/contact">Get in Touch</Link>
      </section>
    </main>
  );
}

export default About;