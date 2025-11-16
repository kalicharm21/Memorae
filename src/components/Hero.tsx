import { motion } from 'framer-motion';
import { MessageSquare, Play, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

// Update the image path as needed (for example: /images/hero-image.jpg or your import)
const heroImage = "photo.png"; // If you want to use the locally attached file, use the correct path or static import

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-32 overflow-hidden grain">
      <div className="absolute inset-0 gradient-hero -z-20" />
      <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-3xl -z-10" />
      <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/20 blur-3xl -z-10" />
      
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - text content */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center lg:text-left space-y-8">
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-primary/20">
              <Sparkles className="w-5 h-5 text-primary animate-pulse-glow" />
              <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-500 to-teal-400 text-sm font-semibold">
                Your AI Memory Mate on WhatsApp
              </span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-5xl lg:text-7xl font-black leading-[1.1]">
              Your Smart WhatsApp Assistant
              <br />
              <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-500 to-teal-400">
                That Remembers Everything
              </span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-xl lg:text-2xl text-muted-foreground max-w-2xl">
              Never forget important tasks again. Just text Memorae naturally, and we'll handle the rest.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="text-lg px-10 h-14 bg-gradient-to-r from-primary via-blue-500 to-teal-400 text-white border-0 hover:opacity-90 hover-lift glow-primary font-semibold">
                <MessageSquare className="w-5 h-5 mr-2" />Connect on WhatsApp
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-10 h-14 glass hover:bg-white/10 font-semibold group">
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />Watch Demo
              </Button>
            </motion.div>
          </motion.div>
          {/* Right column - image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="flex justify-center lg:justify-end"
          >
            <img
              src={heroImage}
              alt="Illustration"
              className="w-full max-w-md rounded-3xl shadow-lg object-contain" // Adjust classes as needed
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
