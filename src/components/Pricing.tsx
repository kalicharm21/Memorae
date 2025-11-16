import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from './ui/button';

const plans = [
  { name: 'Free', price: '₹0', features: ['10 reminders/month', 'Basic features', 'WhatsApp support'] },
  { name: 'Pro', price: '₹99', features: ['Unlimited reminders', 'Calendar sync', 'Priority support', 'Voice notes'], popular: true },
  { name: 'Lifetime', price: '₹999', features: ['Everything in Pro', 'Lifetime access', 'VIP support', 'Early access'] },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Simple{' '}
            <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-500 to-teal-400">
              Pricing
            </span>
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`bg-card rounded-2xl p-8 border ${
                plan.popular ? 'border-primary shadow-glow' : 'border-border'
              } hover-lift relative`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary via-blue-500 to-teal-400 text-white text-sm font-semibold">
                  Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="text-4xl font-black mb-6">
                {plan.price}
                <span className="text-sm text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-secondary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button className={`w-full ${plan.popular ? 'bg-gradient-to-r from-primary via-blue-500 to-teal-400 text-white glow-primary' : ''}`}>
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
