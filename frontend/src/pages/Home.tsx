import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <section className="bg-gradient-to-b from-navy to-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-5 py-28">
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="max-w-3xl font-display text-4xl font-medium leading-tight md:text-6xl">
          YOUR JOURNEY TO KENYA STARTS HERE.
        </motion.h1>
        <p className="mt-6 max-w-xl text-white/80">
          From immigration documentation and permit application assistance to relocation guidance,
          OUgo helps you navigate your journey to Kenya with confidence.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/apply" className="btn-gold">START YOUR APPLICATION</Link>
          <Link to="/services" className="btn-outline">EXPLORE OUR SERVICES</Link>
          <Link to="/book" className="btn-outline">BOOK A CONSULTATION</Link>
        </div>
        <p className="mt-16 text-xs text-white/50">Phase 1 foundation. Full homepage sections are built in Phase 2.</p>
      </div>
    </section>
  );
}
