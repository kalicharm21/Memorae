import { motion } from 'framer-motion';
import { AlertCircle, Calendar, Frown, Smartphone } from 'lucide-react';

const painPoints = [
  { icon: Frown, title: 'Forget Important Tasks', description: 'Birthdays, meetings, deadlines slip through the cracks' },
  { icon: Calendar, title: 'Too Many Apps', description: 'Switching between calendar, notes, and reminder apps' },
  { icon: AlertCircle, title: 'Miss Deadlines', description: 'No reliable system to keep track of everything' },
  { icon: Smartphone, title: 'Overwhelming Notes', description: 'Sticky notes and scattered reminders everywhere' },
];

export default function PainPoints() {
  return (
    <section className="py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Stop{' '}
            <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-500 to-teal-400">
              Losing Track
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We know the pain of forgetting important things. That's why we built Memorae.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all hover-lift"
            >
              <point.icon className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">{point.title}</h3>
              <p className="text-muted-foreground">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
