import { Activity, HeartPulse, ShieldCheck, Compass } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { services } from "../../data/clinicData";

const iconMap = {
  Activity,
  HeartPulse,
  ShieldCheck,
  Compass,
};

function Services() {
  return (
    <section className="border-t border-border-subtle bg-surface py-14 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Treatment Services"
          title="How we can help you"
          subtitle="Thoughtful, evidence-informed physiotherapy tailored to your condition, daily routine, and recovery goals."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Activity;
            return (
              <article
                key={service.id}
                className="flex flex-col rounded-xl border border-border-subtle bg-bg-main p-6 transition-colors duration-200 hover:border-primary/40"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-primary">
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold leading-snug text-text-main">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Services;
