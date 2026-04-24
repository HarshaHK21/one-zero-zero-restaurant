import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const ease = [0.25, 0.1, 0.25, 1];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease }}
        className={`fixed top-0 w-full z-50 flex justify-between items-center px-8 md:px-16 lg:px-24 py-5 transition-all duration-500 ${
          scrolled
            ? 'bg-white/70 backdrop-blur-2xl shadow-[0_1px_0_rgba(0,0,0,0.05)]'
            : 'bg-transparent'
        }`}
      >
        <a href="#" className="font-heading text-3xl tracking-tight relative z-50">
          100°
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-12">
          <a href="#colombo" className="text-sm font-normal text-dark/70 hover:text-gold transition-colors duration-500">
            Colombo
          </a>
          <a href="#dubai" className="text-sm font-normal text-dark/70 hover:text-gold transition-colors duration-500">
            Dubai
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden relative z-50 w-8 h-8 flex flex-col items-center justify-center gap-[6px]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-6 h-[1.5px] bg-dark block origin-center"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="w-6 h-[1.5px] bg-dark block"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-6 h-[1.5px] bg-dark block origin-center"
          />
        </button>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 32px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 32px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 32px)' }}
            transition={{ duration: 0.6, ease }}
            className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-10"
          >
            {['Colombo', 'Dubai'].map((city, i) => (
              <motion.a
                key={city}
                href={`#${city.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.6, ease }}
                className="font-heading text-5xl hover:text-gold transition-colors duration-500"
              >
                {city}
              </motion.a>
            ))}
            <motion.a
              href="#collection"
              onClick={() => setMenuOpen(false)}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6, ease }}
              className="text-[11px] uppercase tracking-[0.3em] text-muted hover:text-gold transition-colors duration-500 mt-6"
            >
              View Menu
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}