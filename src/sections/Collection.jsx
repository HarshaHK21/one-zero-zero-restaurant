import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ── Main menu categories (top buttons) ── */
const MENU_CATEGORIES = [
  'GENERAL',
  'TASTING MENU @ 100',
  'DEFINED MENU @ DUBAI',
  'GENERIC MENU @ DUBAI',
];

/* ── Sub-category tabs ── */
const SUB_CATEGORIES = [
  'SIGNATURE',
  'APPETIZER',
  'SOUP',
  'SALAD',
  'SANDWICH',
  'BURGER',
  'PASTA',
  'WOK',
  'VEG',
  'EGG',
  'GRILL',
  'BBQ',
  'BITES',
  'SIZZLER',
  'DESSERT',
];

/* ── Food items data ── */
const FOOD_ITEMS = {
  GENERAL: {
    SIGNATURE: [
      {
        id: 1,
        name: 'Kos Ata with Baby Mussole',
        price: 'LKR 1,600',
        desc: '',
        img: '/assets/food-poke-bowl.png',
        highlight: false,
      },
      {
        id: 2,
        name: 'Dandhila Soup',
        price: 'LKR 1,000',
        desc: '',
        img: '/assets/food-purple-soup.png',
        highlight: true,
      },
      {
        id: 3,
        name: 'Pot (serves 4)',
        price: 'LKR 3,000',
        desc: 'Signature pot dish',
        img: '/assets/food-flatbread.png',
        highlight: true,
      },
      {
        id: 4,
        name: 'Rabu Salad',
        price: 'LKR 800',
        desc: '',
        img: '/assets/food-green-salad.png',
        highlight: false,
      },
      {
        id: 5,
        name: 'Dhandila Kiri Ala Roti',
        price: 'LKR 1,500',
        desc: 'with Pork Curry',
        img: '/assets/food-roti-curry.png',
        highlight: true,
      },
      {
        id: 6,
        name: 'Rice & Curry (Pork)',
        price: 'LKR 2,600',
        desc: 'Serves 2. Kohila Red Onion Rice, Cashew Curry with 3 Condiments',
        img: '/assets/food-rice-curry.png',
        highlight: false,
      },
      {
        id: 7,
        name: 'Rice & Curry (Turkey)',
        price: 'LKR 2,000',
        desc: 'Serves 2. Kohila Red Onion Rice, Cashew Curry with 3 Condiments',
        img: '/assets/food-biriyani.jpg',
        highlight: false,
      },
      {
        id: 8,
        name: 'Rice & Curry (Mutton)',
        price: 'LKR 3,200',
        desc: 'Serves 2. Kohila Red Onion Rice, Cashew Curry with 3 Condiments',
        img: '/assets/food-lamprais.jpg',
        highlight: false,
      },
      {
        id: 9,
        name: 'Pani Waraka Ice-Cream',
        price: 'LKR 1,000',
        desc: '',
        img: '/assets/food-dessert.jpg',
        highlight: false,
      },
    ],
    APPETIZER: [
      {
        id: 10,
        name: 'Prawn Tempura',
        price: 'LKR 1,800',
        desc: 'Crispy batter, tamarind dip',
        img: '/assets/food-prawn.jpg',
        highlight: true,
      },
      {
        id: 11,
        name: 'Crab Cakes',
        price: 'LKR 2,200',
        desc: 'Jaffna-style, lime aioli',
        img: '/assets/food-crab.jpg',
        highlight: false,
      },
      {
        id: 12,
        name: 'Spring Rolls',
        price: 'LKR 900',
        desc: 'Vegetable medley, sweet chilli',
        img: '/assets/food-kottu.jpg',
        highlight: false,
      },
    ],
    SOUP: [
      {
        id: 13,
        name: 'Mulligatawny Soup',
        price: 'LKR 950',
        desc: 'Classic Anglo-Sri Lankan broth',
        img: '/assets/food-purple-soup.png',
        highlight: true,
      },
      {
        id: 14,
        name: 'Tom Yum Prawn',
        price: 'LKR 1,400',
        desc: 'Spicy, sour, aromatic',
        img: '/assets/food-prawn.jpg',
        highlight: false,
      },
    ],
    SALAD: [
      {
        id: 15,
        name: 'Garden Fresh Salad',
        price: 'LKR 750',
        desc: 'Mixed greens, citrus dressing',
        img: '/assets/food-green-salad.png',
        highlight: false,
      },
    ],
    SANDWICH: [],
    BURGER: [
      {
        id: 16,
        name: 'Ceylon Spice Burger',
        price: 'LKR 1,800',
        desc: 'Wagyu patty, cinnamon onion jam',
        img: '/assets/food-kottu.jpg',
        highlight: true,
      },
    ],
    PASTA: [],
    WOK: [],
    VEG: [],
    EGG: [],
    GRILL: [
      {
        id: 17,
        name: 'Grilled Lobster Tail',
        price: 'LKR 6,800',
        desc: 'Garlic butter, charred lime',
        img: '/assets/food-lobster.jpg',
        highlight: true,
      },
    ],
    BBQ: [],
    BITES: [],
    SIZZLER: [],
    DESSERT: [
      {
        id: 18,
        name: 'Watalappan',
        price: 'LKR 1,200',
        desc: 'Traditional coconut custard',
        img: '/assets/food-dessert.jpg',
        highlight: true,
      },
    ],
  },
};

const ease = [0.25, 0.1, 0.25, 1];

export default function Collection() {
  const [activeCategory, setActiveCategory] = useState('GENERAL');
  const [activeSubCategory, setActiveSubCategory] = useState('SIGNATURE');

  /* Get items for current selection */
  const categoryData = FOOD_ITEMS[activeCategory] || FOOD_ITEMS['GENERAL'];
  const items = categoryData[activeSubCategory] || [];

  return (
    <section id="the-collection" className="collection-section">
      <div className="collection-container">
        {/* ── Heading ── */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="collection-heading"
        >
          <h2 className="collection-title">The Collection</h2>
        </motion.div>

        {/* ── Menu Category Buttons ── */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="collection-categories"
        >
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setActiveSubCategory('SIGNATURE');
              }}
              className={`collection-cat-btn ${
                activeCategory === cat ? 'active' : ''
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* ── Divider ── */}
        <div className="collection-divider" />

        {/* ── Sub-category Tabs ── */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          className="collection-subcategories"
        >
          <div className="collection-subcategories-inner">
            {SUB_CATEGORIES.map((sub) => (
              <button
                key={sub}
                onClick={() => setActiveSubCategory(sub)}
                className={`collection-sub-btn ${
                  activeSubCategory === sub ? 'active' : ''
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── Food Cards Grid ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${activeSubCategory}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="collection-grid"
          >
            {items.length > 0 ? (
              items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease }}
                  className="collection-card"
                >
                  <div className="collection-card-img">
                    <img
                      src={item.img}
                      alt={item.name}
                      loading="lazy"
                    />
                  </div>
                  <div className="collection-card-info">
                    <h3
                      className={`collection-card-name ${
                        item.highlight ? 'highlight' : ''
                      }`}
                    >
                      {item.name}
                    </h3>
                    <p className="collection-card-price">{item.price}</p>
                    {item.desc && (
                      <p className="collection-card-desc">{item.desc}</p>
                    )}
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="collection-empty">
                <p>No items available in this category yet.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* ── View Full Menu Book Button ── */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease }}
          className="collection-cta"
        >
          <a href="#" className="collection-cta-btn">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            View Full Menu Book
          </a>
        </motion.div>
      </div>
    </section>
  );
}
