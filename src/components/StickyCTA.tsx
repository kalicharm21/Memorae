import { MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StickyCTA() {
  return (
    <motion.a href="#" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1 }} className="fixed bottom-6 right-6 w-14 h-14 rounded-full gradient-premium flex items-center justify-center shadow-glow hover:scale-110 transition-transform z-50">
      <MessageSquare className="w-6 h-6 text-white" />
    </motion.a>
  );
}
