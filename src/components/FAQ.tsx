import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How does Memorae work?',
    answer:
      "Simply add Memorae to your WhatsApp contacts and send a text message with your reminder. Our AI understands natural language, so you can type just like you'd talk to a friend. Memorae will organize it and remind you at the perfect time.",
  },
  {
    question: 'Is my data secure?',
    answer:
      'Absolutely! We use end-to-end encryption for all messages and reminders. Your data is never shared with third parties, and we comply with all major data protection regulations including GDPR.',
  },
  {
    question: 'Can I try it before paying?',
    answer:
      'Yes! Our Free plan gives you 50 reminders per month with no credit card required. You can also start a 14-day free trial of any paid plan to test all premium features.',
  },
  {
    question: 'What makes Memorae different from other reminder apps?',
    answer:
      'Memorae lives in WhatsApp, where you already are. No new apps to download or interfaces to learn. Just text naturally and we handle everything. Plus, our AI understands context and timing better than traditional calendar apps.',
  },
  {
    question: 'Can I use it for my team?',
    answer:
      'Yes! Our Pro plan includes team collaboration features, shared reminders, and admin controls. Perfect for small teams, families, or project groups.',
  },
  {
    question: 'How do I cancel my subscription?',
    answer:
      "You can cancel anytime from your account settings. No questions asked, and you'll continue to have access until the end of your billing period.",
  },
];

export default function FAQ() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Got{' '}
            <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-500 to-teal-400">
              Questions?
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We've got answers. Can't find what you're looking for? Chat with us!
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-2xl border border-border px-6 hover:border-primary/50 transition-all"
              >
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-muted-foreground mb-4">Still have questions?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-all"
          >
            Contact Support
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
