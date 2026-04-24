import { motion } from 'framer-motion';

export default function FoodCard({ item, index }) {
  // Odd-indexed cards (0-based: index 1, 3) shift down to create zigzag
  const isOffset = index % 2 === 1;

  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.8,
        delay: index * 0.08,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={`food-card-wrap cursor-pointer ${isOffset ? 'mt-16' : ''}`}
    >
      {/* Card container with rounded corners and subtle border */}
      <div className="bg-white rounded-[10px] overflow-hidden border border-zinc-200/80 shadow-sm hover:shadow-lg transition-shadow duration-500">
        {/* Image */}
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={item.img}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1s] ease-out"
          />
        </div>

        {/* Text content */}
        <div className="px-5 py-4 text-center">
          <h3 className="font-heading text-xl md:text-2xl text-gold mb-2">{item.name}</h3>
          <p className="text-muted text-xs leading-relaxed">{item.desc}</p>
        </div>
      </div>
    </motion.div>
  );
}
