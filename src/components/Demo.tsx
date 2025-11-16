import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Demo() {
  const [messageIndex, setMessageIndex] = useState(0);

  const messages = [
    { role: 'user', text: "Remind me to buy groceries at 5 PM", delay: 0 },
    { role: 'bot', text: "✅ Got it! I'll remind you to buy groceries today at 5 PM", delay: 1000 },
    { role: 'user', text: "Also add milk to the list", delay: 2500 },
    { role: 'bot', text: "✅ Added milk to your grocery list", delay: 3500 },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 px-4 bg-muted/30 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl lg:text-6xl font-black mb-6">
            See It In{' '}
            <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-500 to-teal-400">
              Action
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Watch how naturally Memorae works with your everyday conversations
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-lg mx-auto"
        >
          {/* Phone Frame */}
          <div className="relative aspect-[9/19] bg-card rounded-[3rem] border-8 border-foreground/10 shadow-2xl overflow-hidden">
            {/* Phone Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-foreground/10 rounded-b-3xl z-10" />

            {/* Chat Header */}
            <div className="sticky top-0 bg-card/80 backdrop-blur-lg border-b border-border px-6 py-4 flex items-center gap-3 z-10">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary via-blue-500 to-teal-400 flex items-center justify-center text-white font-bold">
                M
              </div>
              <div>
                <div className="font-semibold">Memorae</div>
                <div className="text-xs text-muted-foreground">Always online</div>
              </div>
            </div>

            {/* Messages */}
            <div className="p-6 space-y-4 h-[calc(100%-5rem)] overflow-hidden">
              {messages.slice(0, messageIndex + 1).map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                      message.role === 'user'
                        ? 'bg-gradient-to-r from-primary via-blue-500 to-teal-400 text-white glow-primary'
                        : 'bg-muted text-foreground'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Typing Indicator */}
            {messageIndex % 2 === 0 && (
              <div className="absolute bottom-24 left-6">
                <div className="bg-muted px-4 py-3 rounded-2xl flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse" />
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            )}
          </div>

          {/* Decorative Elements */}
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-primary/30 blur-3xl -z-10"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-accent/30 blur-3xl -z-10"
          />
        </motion.div>
      </div>
    </section>
  );
}
