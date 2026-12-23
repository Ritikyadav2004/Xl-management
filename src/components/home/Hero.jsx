import Container from "../common/Container";
import Button from "../common/Button";
import { images } from "../../data/clinicData";

function Hero() {
  return (
    <section className="bg-bg-main py-12 sm:py-16 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left column */}
          <div className="max-w-xl">
            <p className="text-sm font-medium text-primary">
              Personalised Physiotherapy &amp; Rehabilitation
            </p>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-tight text-text-main sm:text-5xl lg:text-[60px] lg:leading-[1.1]">
              Move better. Live better.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-text-muted sm:text-lg">
              Calm, one-on-one physiotherapy care designed to help you recover
              from injury, ease persistent pain, and build lasting confidence in
              your everyday movement.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button to="/contact" variant="primary">
                Book an Appointment
              </Button>
              <Button to="/about" variant="secondary">
                Explore Our Approach
              </Button>
            </div>
          </div>

          {/* Right column */}
          <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
            <img
              src={images.hero}
              alt="Physiotherapist guiding a patient through a rehabilitation exercise in a bright clinic"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
