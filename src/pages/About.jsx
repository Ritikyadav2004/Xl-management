import { useEffect } from "react";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import AppointmentCTA from "../components/home/AppointmentCTA";
import { coreValues, images, teamMembers } from "../data/clinicData";

function About() {
  useEffect(() => {
    document.title = "About Us | VitalMove Physiotherapy";
  }, []);

  return (
    <main>
      {/* Intro Heading + Hero Photograph */}
      <section className="bg-bg-main py-12 sm:py-16 lg:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-primary">About VitalMove</p>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-tight text-text-main sm:text-5xl lg:text-[56px] lg:leading-[1.1]">
              Helping you move with confidence.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-text-muted sm:text-lg">
              We created VitalMove Physiotherapy to offer calm, thoughtful, and
              individualised rehabilitation in a space where patients feel heard,
              respected, and supported.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-xl border border-border-subtle bg-surface sm:mt-14">
            <img
              src={images.aboutHero}
              alt="Physiotherapy rehabilitation session in a bright modern environment"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </Container>
      </section>

      {/* Our Story */}
      <section className="border-t border-border-subtle bg-surface py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="max-w-xl">
              <SectionHeading eyebrow="Our Story" title="A quieter approach to recovery" />
              <p className="mt-5 text-base leading-relaxed text-text-muted sm:text-lg">
                Too often, rehabilitation feels rushed or impersonal. VitalMove
                was built around a simpler idea: give every patient unhurried
                one-on-one time, a clear explanation of what is happening, and a
                practical plan they can actually follow.
              </p>
              <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
                Our clinic focuses on long-term movement health—combining
                careful assessment, hands-on therapy, and progressive exercise
                rather than short-term fixes.
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-border-subtle bg-bg-main">
              <img
                src={images.aboutStory}
                alt="Clinician discussing a personalised recovery plan with a patient"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & Patient-Centred Approach */}
      <section className="border-t border-border-subtle bg-bg-main py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 border-t border-border-subtle pt-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-heading text-2xl font-semibold text-text-main sm:text-3xl">
                Our mission &amp; philosophy
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
                Our mission is to make evidence-informed physiotherapy
                accessible, clear, and genuinely supportive. We believe
                recovery works best when you understand your body and feel
                actively involved in every step of your plan.
              </p>
            </div>

            <div className="border-t border-border-subtle pt-8 lg:border-t-0 lg:border-l lg:pl-16 lg:pt-0">
              <h2 className="font-heading text-2xl font-semibold text-text-main sm:text-3xl">
                Patient-centred approach
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
                Every appointment starts by listening. Whether your goal is
                returning to sport, recovering safely after surgery, or walking
                comfortably through your day, we adjust each session to match
                your current comfort and pace.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="border-t border-border-subtle bg-surface py-14 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="What Guides Us"
            title="Our core values"
            subtitle="The principles behind every assessment, conversation, and treatment plan."
          />

          <div className="mt-12 divide-y divide-border-subtle border-y border-border-subtle">
            {coreValues.map((value, index) => (
              <div
                key={value.title}
                className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <span className="font-heading text-sm font-semibold text-primary sm:col-span-1">
                  0{index + 1}
                </span>
                <h3 className="font-heading text-xl font-semibold text-text-main sm:col-span-4">
                  {value.title}
                </h3>
                <p className="text-base leading-relaxed text-text-muted sm:col-span-7">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Meet the Team */}
      <section className="border-t border-border-subtle bg-bg-main py-14 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Meet the Team"
            title="Placeholder team profiles"
            subtitle="Actual therapist names, verified credentials, and clinical experience should replace these placeholders before publishing."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {teamMembers.map((member) => (
              <article
                key={member.id}
                className="rounded-xl border border-border-subtle bg-surface p-6"
              >
                <p className="text-xs font-medium text-primary">
                  Placeholder Profile
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold text-text-main">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-text-muted">
                  {member.role}
                </p>
                <div className="mt-4 border-t border-border-subtle pt-4 text-sm leading-relaxed text-text-muted">
                  <p>{member.qualifications}</p>
                  <p className="mt-2">{member.experience}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <AppointmentCTA />
    </main>
  );
}

export default About;
