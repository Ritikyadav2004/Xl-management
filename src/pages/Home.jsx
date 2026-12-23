import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import {
  clinicInfo,
  services,
  approaches,
  experts,
  testimonials,
  facilities,
} from "../data/clinicData";

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section>
        <h1>Move Better, Live Pain-Free</h1>
        <p>{clinicInfo.tagline}</p>
        <div>
          <Link to="/contact">Book Appointment</Link>
          <Link to="/about">Learn More</Link>
        </div>
      </section>

      {/* Brief Introduction */}
      <section>
        <SectionHeading
          title={`Welcome to ${clinicInfo.name}`}
          subtitle="Dedicated care for injury recovery, chronic pain relief, and long-term mobility."
        />
        <p>
          Our clinic combines hands-on physiotherapy with modern rehabilitation
          programs tailored to your daily life and recovery goals.
        </p>
      </section>

      {/* Services Overview */}
      <section>
        <SectionHeading
          title="Our Services"
          subtitle="Focused treatments for orthopedic, sports, and neurological recovery."
        />
        <div>
          {services.map((service) => (
            <article key={service.id}>
              <h3>{service.title}</h3>
              <p>{service.shortDesc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Treatment Approaches */}
      <section>
        <SectionHeading
          title="Treatment Approaches"
          subtitle="Proven methods designed around your comfort and progress."
        />
        <div>
          {approaches.map((item) => (
            <article key={item.id}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Meet Our Experts */}
      <section>
        <SectionHeading
          title="Meet Our Experts"
          subtitle="Qualified physiotherapists committed to your recovery."
        />
        <div>
          {experts.map((expert) => (
            <article key={expert.id}>
              <h3>{expert.name}</h3>
              <p>{expert.role}</p>
              <p>{expert.qualification}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Patient Testimonials */}
      <section>
        <SectionHeading title="Patient Testimonials" />
        <div>
          {testimonials.map((item) => (
            <blockquote key={item.id}>
              <p>"{item.review}"</p>
              <footer>
                — {item.name} ({item.treatment})
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Facilities Highlights */}
      <section>
        <SectionHeading title="Our Facilities" />
        <ul>
          {facilities.map((facility, index) => (
            <li key={index}>{facility}</li>
          ))}
        </ul>
      </section>

      {/* Appointment CTA */}
      <section>
        <h2>Ready to Start Your Recovery?</h2>
        <p>Schedule an assessment with our physiotherapy team today.</p>
        <Link to="/contact">Contact Us / Book Now</Link>
      </section>
    </main>
  );
}

export default Home;