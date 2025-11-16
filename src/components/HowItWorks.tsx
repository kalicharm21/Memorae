import { motion } from 'framer-motion';
import { MessageCircle, Wand2, Bell } from 'lucide-react';

const steps = [
  { icon: MessageCircle, title: 'Add Memorae to WhatsApp', description: 'Connect with one simple click. No downloads, no setup.' },
  { icon: Wand2, title: 'Just Talk Naturally', description: "Type your reminder like you'd tell a friend" },
  { icon: Bell, title: 'We Handle the Rest', description: 'Memorae organizes and reminds you at the perfect moment' },
];

export default function HowItWorks() {
  return (
    <section className="py-32 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Simple as{' '}
            <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-500 to-teal-400">
              1-2-3
            </span>
          </h2>
        </motion.div>
        <div className="grid lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-r from-primary via-blue-500 to-teal-400 flex items-center justify-center text-white font-bold text-xl shadow-glow">
                {index + 1}
              </div>
              <div className="bg-card rounded-2xl p-8 border border-border hover-lift h-full">
                <step.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
