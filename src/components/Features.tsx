import { motion } from 'framer-motion';
import { MessageSquare, Calendar, Clock, Zap, Shield, Globe } from 'lucide-react';

const features = [
  { icon: MessageSquare, title: 'Voice-based Reminders', description: 'Just speak or text naturally' },
  { icon: Calendar, title: 'Smart Calendar Sync', description: 'Automatically syncs with Google Calendar' },
  { icon: Clock, title: 'Perfect Timing', description: 'Get reminded at the right moment' },
  { icon: Zap, title: 'Lightning Fast', description: 'Set reminders in seconds' },
  { icon: Shield, title: 'Privacy First', description: 'End-to-end encrypted' },
  { icon: Globe, title: 'Works Everywhere', description: 'On WhatsApp, where you already are' },
];

export default function Features() {
  return (
    <section className="py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-7">
            Everything You Need,{' '}
            <span className="inline-block h-35 bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-500 to-teal-400">
              Nothing You Don't
            </span>
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all hover-lift"
            >
              <feature.icon className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Decorative Y-axis bar at the bottom, animated */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mx-auto mt-16 w-1 h-24 bg-gradient-to-b from-primary via-blue-500 to-teal-400 rounded-full origin-top"
      />
    </section>
  );
}
