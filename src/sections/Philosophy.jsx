import { motion } from 'framer-motion';
import philosophyImg from '../assets/grok-video-4833c646-6191-4332-9e1c-45f9d8a4c202 2.png';

export default function Philosophy() {
  const ease = [0.25, 0.1, 0.25, 1];

  return (
    <section className="py-32 px-8 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — Story */}
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease }}
          >
            <p className="font-heading text-gold text-3xl md:text-4xl mb-8">
              Our Philosophy
            </p>
            <h2 className="font-heading text-4xl md:text-6xl leading-[0.95] mb-10">
              The Story of
              <br />
              <span className="text-gold">100</span>
            </h2>
            <div className="space-y-8 text-muted leading-relaxed text-[15px]">
              <p>
                At 100°, we believe that cuisine is the most potent form of storytelling.
                Our journey begins in the lush spice gardens of central Sri Lanka, where
                cinnamon, cardamom, and clove have been cultivated for centuries
              </p>
              <p>
                We bridge the gap between the traditional home cooking of Colombo
                and the refined culinary expectations of the modern world. Every dish is
                a study in contrast—fiery heat tempered by coconut milk, complex spice
                blends balanced by fresh herbs.
              </p>
              <p>
                Whether in our Colombo flagship or our Dubai outpost, the essence
                remains the same: a commitment to  authenticity, elevated by technique
                and presented with minimalist grace.
              </p>
            </div>
          </motion.div>

          {/* Right — Image */}
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="relative"
          >
            <div className="overflow-hidden rounded-tr-[20px] rounded-br-[20px] border-t-2 border-gold/40 max-h-[550px]">
              <img
                src={philosophyImg}
                alt="Cocktail with dried citrus garnish on menu"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1.2s] ease-out"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
