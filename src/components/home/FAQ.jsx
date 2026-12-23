import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { faqs } from "../../data/clinicData";

function FAQ() {
  const [openId, setOpenId] = useState(faqs[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="border-t border-border-subtle bg-bg-main py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Common Questions"
              title="Frequently asked questions"
              subtitle="Practical answers to help you prepare for your first visit."
            />
          </div>

          <div className="border-t border-border-subtle lg:col-span-7">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border-b border-border-subtle"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-text-main transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-lg"
                  >
                    <span>{faq.question}</span>
                    <span className="shrink-0 text-primary" aria-hidden="true">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="pb-5 pr-8 text-sm leading-relaxed text-text-muted sm:text-base"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default FAQ;
