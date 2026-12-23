import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { images } from "../../data/clinicData";

function ClinicIntro() {
  return (
    <section className="border-t border-border-subtle bg-bg-main py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
            <img
              src={images.clinicIntro}
              alt="Clean and calm physiotherapy treatment space with natural daylight"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="max-w-xl">
            <SectionHeading
              eyebrow="About the Clinic"
              title="Care built around you."
            />
            <p className="mt-5 text-base leading-relaxed text-text-muted sm:text-lg">
              At VitalMove Physiotherapy, we take time to understand your story
              before recommending treatment. Rather than rushing through generic
              routines, we focus on clear explanations, hands-on care, and
              manageable exercises that fit into your everyday life.
            </p>
            <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
              Whether you are managing chronic stiffness or rebuilding strength
              after surgery, our goal is steady, sustainable progress you can
              feel confident about.
            </p>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-primary/40 underline-offset-8 transition-colors duration-200 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-base"
            >
              About VitalMove
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ClinicIntro;
