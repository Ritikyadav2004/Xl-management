import Container from "../common/Container";
import Button from "../common/Button";

function AppointmentCTA() {
  return (
    <section className="bg-primary py-14 sm:py-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Take the first step towards better movement.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
              Have a question or ready to schedule an initial assessment? Send
              an enquiry and our team will help you plan your visit.
            </p>
          </div>
          <Button to="/contact" variant="light" className="shrink-0">
            Book an Appointment
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default AppointmentCTA;
