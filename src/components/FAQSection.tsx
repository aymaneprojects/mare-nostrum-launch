import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  title?: string;
  faqs: FAQ[];
  className?: string;
}

// Le schéma FAQ est géré uniquement par SEOHead (doublons signalés par la Search Console).
const FAQSection = ({ title = "Questions fréquentes", faqs, className = "" }: FAQSectionProps) => (
  <section className={`mn-section !py-16 md:!py-32 ${className}`}>
    <div className="mn-cadre grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <h2 className="mn-titre-section text-foreground lg:sticky lg:top-32 lg:self-start" data-r>
        {title}
      </h2>
      <Accordion type="single" collapsible className="w-full border-t border-border" data-r>
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="border-border">
            <AccordionTrigger className="text-left text-base md:text-lg font-medium py-6 hover:no-underline hover:text-turquoise transition-colors [&[data-state=open]]:text-turquoise">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground max-w-prose text-base leading-relaxed pb-6">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;
