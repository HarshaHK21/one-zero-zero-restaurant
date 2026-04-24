import { motion } from 'framer-motion';
import heroImg from '../assets/Orange-vanilla-anise 2.png';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      <div className="w-full max-w-7xl mx-auto px-8 md:px-16 lg:px-24 flex flex-col md:flex-row items-end relative z-10 pt-28 md:pt-0">
        {/* Left — "100" title, description, CTAs */}
        <div className="md:w-1/2 mb-12 md:mb-0">
          {/* Large "100" heading */}
          <motion.h1
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-heading text-[11rem] sm:text-[14rem] md:text-[16rem] lg:text-[20rem] leading-[0.82] tracking-tight text-dark mb-8"
          >
            100
          </motion.h1>

          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-sm font-normal max-w-md text-dark leading-relaxed mb-10"
          >
            An intimate journey through the finest flavors, crafted with passion and presented with precision at our exclusive destinations.
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex gap-4 flex-wrap"
          >
            <a
              href="#collection"
              className="bg-dark rounded-lg text-white px-6 py-3 text-[12px] font-semibold tracking-[0.02em] hover:bg-gold transition-colors duration-500"
            >
              Discover our menu
            </a>
            <a
              href="#locale"
              className="border rounded-lg border-dark/30 px-6 py-3 text-[12px] font-semibold tracking-[0.02em] hover:bg-dark hover:text-white transition-all duration-500"
            >
              Reserve a table
            </a>
          </motion.div>
        </div>

        {/* Right — hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="md:w-1/2 flex justify-center md:justify-end items-end mt-32 md:mt-44"
        >
          <img
            src={heroImg}
            alt="Orange-vanilla"
            className="w-full max-w-xs lg:max-w-sm"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;