import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { journeySteps } from "../../data/clinicData";

function RecoveryJourney() {
  return (
    <section className="border-t border-border-subtle bg-surface py-14 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Recovery Journey"
          title="Your path to better movement"
          subtitle="A straightforward, collaborative process from your first visit to ongoing independence."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-border-subtle pt-10 md:grid-cols-3 md:gap-10">
          {journeySteps.map((step, index) => (
            <div
              key={step.number}
              className={`${
                index > 0
                  ? "border-t border-border-subtle pt-8 md:border-t-0 md:border-l md:pl-10 md:pt-0"
                  : ""
              }`}
            >
              <span className="font-heading text-sm font-semibold text-primary">
                {step.number}
              </span>
              <h3 className="mt-3 font-heading text-xl font-semibold text-text-main">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-text-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default RecoveryJourney;
