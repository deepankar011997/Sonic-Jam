import { motion } from 'framer-motion';
import { SectionShell } from '../SectionShell';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  const goToNext = () => {
    // This will be handled by parent navigation
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
  };

  return (
    <SectionShell title="">
      <div className="flex min-h-[85vh] flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-4xl text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mx-auto mb-8 flex justify-center"
          >
            <div className="w-32 h-32 flex items-center justify-center rounded-full bg-m3-primary-container">
              <span className="text-6xl">🎵</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-4 bg-gradient-to-r from-m3-primary to-m3-secondary bg-clip-text text-5xl font-bold text-transparent md:text-6xl"
          >
            Sonic Jam
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-12 text-xl text-m3-on-surface-variant md:text-2xl"
          >
            Exploring the Power of Sound in User Experience
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={goToNext}
            className="mx-auto flex items-center gap-2 rounded-full bg-m3-primary px-8 py-4 text-lg font-semibold text-m3-on-primary shadow-lg hover:shadow-xl"
          >
            Let's Begin
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </SectionShell>
  );
}
