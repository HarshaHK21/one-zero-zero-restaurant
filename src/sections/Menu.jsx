import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FoodCard from '../components/FoodCard';

const CATEGORIES = [
  'Lunch',
  'Seafood Specials',
  'Sri Lankan Heritage',
  'Tasting Menu',
  "Chef's Specials",
];

const ALL_ITEMS = [
  {
    id: 1, name: 'Jaffna Crab Curry', price: 'LKR 4,200',
    desc: 'Slow-simmered northern spice, finished with coconut and served with roasted paan.',
    img: '/assets/food-crab.jpg',
    categories: ['Seafood Specials', 'Sri Lankan Heritage', "Chef's Specials"],
  },
  {
    id: 2, name: 'Black Pork Curry', price: 'LKR 3,800',
    desc: 'Slow-simmered northern spice, finished with coconut and served with roasted paan.',
    img: '/assets/food-lamprais.jpg',
    categories: ['Lunch', 'Sri Lankan Heritage'],
  },
  {
    id: 3, name: 'Watalappan', price: 'LKR 1,200',
    desc: 'Slow-simmered northern spice, finished with coconut and served with roasted paan.',
    img: '/assets/food-dessert.jpg',
    categories: ['Lunch', 'Sri Lankan Heritage', 'Tasting Menu', "Chef's Specials"],
  },
  {
    id: 4, name: 'String Hoppers', price: 'LKR 1,900',
    desc: 'Slow-simmered northern spice, finished with coconut and served with roasted paan.',
    img: '/assets/food-hoppers.jpg',
    categories: ['Lunch', 'Sri Lankan Heritage'],
  },
  {
    id: 5, name: 'Prawn Curry', price: 'LKR 3,800',
    desc: 'Slow-simmered northern spice, finished with coconut and served with roasted paan.',
    img: '/assets/food-prawn.jpg',
    categories: ['Lunch', 'Seafood Specials', "Chef's Specials"],
  },
  {
    id: 6, name: 'Kottu Roti', price: 'LKR 2,200',
    desc: 'Hand-chopped roti, island vegetables',
    img: '/assets/food-kottu.jpg',
    categories: ['Lunch', 'Sri Lankan Heritage'],
  },
  {
    id: 7, name: 'Chicken Biriyani', price: 'LKR 2,600',
    desc: 'Saffron-infused, aromatic spices',
    img: '/assets/food-biriyani.jpg',
    categories: ['Lunch', "Chef's Specials"],
  },
  {
    id: 8, name: 'Grilled Lobster Tail', price: 'LKR 6,800',
    desc: 'Garlic butter, charred lime',
    img: '/assets/food-lobster.jpg',
    categories: ['Seafood Specials', 'Tasting Menu', "Chef's Specials"],
  },
];

export default function Menu() {
  const [active, setActive] = useState('Lunch');
  const filtered = ALL_ITEMS.filter((item) =>
    item.categories.includes(active)
  );

  // Show first 5 items for the staggered grid
  const displayItems = filtered.slice(0, 5);

  return (
    <section id="collection" className="pt-[25px] pb-32 px-8 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* See more link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-end mb-8"
        >
          <a
            href="#"
            className="text-gold text-sm font-medium hover:underline transition-all duration-300"
          >
            See more
          </a>
        </motion.div>

        {/* Staggered food card grid — 5 columns on desktop */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="menu-stagger-grid"
          >
            {displayItems.map((item, i) => (
              <FoodCard key={item.id} item={item} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}