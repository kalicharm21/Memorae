import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  { name: 'Priya Sharma', role: 'Busy mom', quote: 'Never missed a PTM again!', rating: 5, avatar: '👩‍💼' },
  { name: 'Rahul Verma', role: 'Startup founder', quote: 'Game changer for managing meetings', rating: 5, avatar: '👨‍💻' },
  { name: 'Anjali Patel', role: 'Student', quote: 'My grades improved!', rating: 5, avatar: '👩‍🎓' },
];

export default function Testimonials() {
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
            Loved by{' '}
            <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-500 to-teal-400">
              Thousands
            </span>
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-card rounded-2xl p-8 border border-border hover-lift"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary via-blue-500 to-teal-400 flex items-center justify-center text-2xl">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
