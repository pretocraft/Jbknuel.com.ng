import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Hammer, HardHat, ShieldCheck } from 'lucide-react';
import Logo from './Logo';

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercentage((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsVisible(false), 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-50"
        >
          {/* Decorative luxury abstract background elements */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] pointer-events-none" />
          
          <div className="relative flex flex-col items-center">
            {/* Pulsing Gold Halo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="absolute -inset-10 bg-gradient-to-r from-gold-500/20 to-gold-700/0 rounded-full blur-2xl gold-glow opacity-30"
            />

            {/* Premium Logo Icon Mark */}
            <motion.div
              initial={{ y: 25, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="w-48 h-48 flex items-center justify-center mb-6"
            >
              <Logo variant="full" size="auto" className="w-full h-full drop-shadow-[0_0_15px_rgba(212,175,55,0.15)]" />
            </motion.div>

            {/* Custom Premium progress bar */}
            <div className="w-64 h-[2px] bg-[#1a1a1a] rounded-full mt-10 overflow-hidden relative border border-[#ffffff05]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(percentage, 100)}%` }}
                className="h-full bg-gradient-to-r from-[#B28F27] via-[#D4AF37] to-[#F6F1CE] shadow-[0_0_8px_#D4AF37]"
              />
            </div>

            {/* Numeric Percentage */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              className="text-[10px] font-mono mt-3 text-gold-300 font-semibold uppercase tracking-widest"
            >
              Configuring Luxury Materials • {Math.min(percentage, 100)}%
            </motion.span>
          </div>

          {/* Slogan Banner */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-10 text-center flex items-center gap-2 text-xs font-heading tracking-widest text-zinc-900/70"
          >
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            QUALITY MATERIALS. STRONGER BUILDINGS.
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
