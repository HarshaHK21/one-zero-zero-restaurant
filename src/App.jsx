import { motion } from 'framer-motion';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Menu from './sections/Menu';
import Collection from './sections/Collection';
import Philosophy from './sections/Philosophy';

/* Spice grid items */
const SPICES = [
  {
    name: 'Ceylon Cinnamon',
    desc: 'Soft, layered heat for broths, desserts and winter service.',
    img: '/assets/food-dessert.jpg',
  },
  {
    name: 'Cardamom',
    desc: 'Citrus-bright aromatics that lift curries and rice dishes.',
    img: '/assets/food-kottu.jpg',
  },
  {
    name: 'Turmeric',
    desc: 'Earthy gold that anchors stocks, marinades and sauces.',
    img: '/assets/food-prawn.jpg',
  },
];

const ease = [0.25, 0.1, 0.25, 1];

function App() {

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />

      {/* ───── Island Cravings Banner ───── */}
      <section className="pt-24 pb-0 px-8 text-center">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease }}
        >
          <h2 className="font-heading text-4xl text-3xl leading-tight mb-5">
            Island cravings, recreated.{' '}
            <span className="text-gold">Simple </span> &amp; Authentic.
          </h2>
          <p className="text-muted text-sm max-w-lg mx-auto leading-relaxed">
           Five winter favourites, built on Ceylon spice and fire-side comfort.
          </p>
        </motion.div>
      </section>
      
      <Menu />
      {/* ───── Cuisine Bento Grid ───── */}
      <section className="pb-32 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl md:text-5xl leading-tight mb-4">
              Taking Ceylon cuisine{' '}
              <span className="text-gold">to the</span> World.
            </h2>
            <p className="text-gold text-sm font-medium mb-5">
              Spice as a design language.
            </p>
            <p className="text-muted text-sm max-w-2xl mx-auto leading-relaxed">
              Our kitchens treat spice like an architect treats line and shadow.
              Cinnamon draws warmth, cardamom lifts the space between flavours,
              and turmeric grounds the dish with colour and structure. The result
              is a modern Ceylon table: recognisably Sri Lankan, composed for the
              world stage.
            </p>
          </motion.div>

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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPICES.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.12, ease }}
                className="group cursor-pointer rounded-l-[14px] border border-gold/30 overflow-hidden hover:shadow-lg hover:shadow-gold/10 transition-all duration-500 flex"
              >
                {/* Left — spice photo */}
                <div className="w-1/2 min-h-[220px] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                {/* Right — text */}
                <div className="w-1/2 bg-[#fdf8f3] p-5 flex flex-col justify-center">
                  <h3 className="font-heading text-2xl md:text-3xl text-gold mb-3 leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-muted text-xs md:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Philosophy />

      {/* ───── The Guide ───── */}
      <section className="py-24 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="text-center mb-20"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-gold mb-4">
              The Guide
            </h2>
            <p className="text-muted text-sm md:text-base max-w-xl mx-auto">
              Two cities, one kitchen language. Choose your guide to 100° in Colombo or Dubai.
            </p>
          </motion.div>

          {/* ── Colombo — text left, images right ── */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-28"
          >
            {/* Left — Info */}
            <div>
              <p className="text-gold text-xs font-semibold uppercase tracking-[0.2em] mb-2">Sri Lanka</p>
              <h3 className="font-heading text-5xl md:text-6xl mb-6">Colombo</h3>
              <p className="text-muted text-sm leading-relaxed mb-8 max-w-md">
                Nestled in the heart of the capital, our flagship location
                brings the essence of Ceylon to life. A sanctuary of colonial
                charm blended with contemporary minimalist luxury.
              </p>

              {/* Contact details */}
              <div className="space-y-5 mb-10">
                <div className="flex items-start gap-3">
                  <span className="text-gold mt-0.5">📍</span>
                  <div>
                    <p className="text-sm font-semibold">100 Galle Face Green</p>
                    <p className="text-muted text-xs">Colombo 00300, Sri Lanka</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-gold mt-0.5">📞</span>
                  <div>
                    <p className="text-sm font-semibold">+94 11 234 5678</p>
                    <p className="text-muted text-xs">colombo@onezerozero.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-gold mt-0.5">🕐</span>
                  <div>
                    <p className="text-sm font-semibold">Lunch: 12:00 PM – 3:30 PM</p>
                    <p className="text-sm font-semibold">Dinner: 7:00 PM – 11:30 PM</p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <a
                href="#"
                className="block w-full bg-gold text-white text-center py-4 rounded-lg font-semibold text-base tracking-wide hover:bg-amber-600 transition-colors duration-300"
              >
                Book a Table &nbsp; →
              </a>
            </div>

            {/* Right — Images */}
            <div>
              <div className="rounded-[14px] overflow-hidden mb-3 h-56">
                <img src="/assets/colombo.jpg" alt="Colombo skyline" className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[14px] overflow-hidden h-44">
                  <img src="/assets/restaurant.jpg" alt="Restaurant interior" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-[14px] bg-[#fdf8f3] flex flex-col items-center justify-center h-44">
                  <span className="text-gold text-3xl mb-2">📍</span>
                  <p className="text-sm font-semibold">Interactive Map</p>
                  <p className="text-muted text-xs mt-1">Open in Google Maps</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Dubai — images left, text right ── */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          >
            {/* Left — Images */}
            <div>
              <div className="rounded-[14px] overflow-hidden mb-3 h-56">
                <img src="/assets/dubai.jpg" alt="Dubai skyline" className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[14px] bg-[#fdf8f3] flex flex-col items-center justify-center h-44">
                  <span className="text-gold text-3xl mb-2">📍</span>
                  <p className="text-sm font-semibold">Interactive Map</p>
                  <p className="text-muted text-xs mt-1">Open in Google Maps</p>
                </div>
                <div className="rounded-[14px] overflow-hidden h-44">
                  <img src="/assets/sunset.jpg" alt="Dubai dining" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Right — Info */}
            <div className="text-right">
              <p className="text-gold text-xs font-semibold uppercase tracking-[0.2em] mb-2">United Arab Emirates</p>
              <h3 className="font-heading text-5xl md:text-6xl mb-6">Dubai</h3>
              <p className="text-muted text-sm leading-relaxed mb-8 max-w-md ml-auto">
                Perched high above the city skyline in DIFC, Dubai 100
                combines ultra-modern luxury with the warm spices of the
                spice route. A world-class dining experience above the
                clouds.
              </p>

              {/* Contact details — right aligned */}
              <div className="space-y-5 mb-10">
                <div className="flex items-start gap-3 justify-end">
                  <div className="text-right">
                    <p className="text-sm font-semibold">Level 100, Gate Village 5</p>
                    <p className="text-muted text-xs">DIFC, Dubai, UAE</p>
                  </div>
                  <span className="text-gold mt-0.5">📍</span>
                </div>
                <div className="flex items-start gap-3 justify-end">
                  <div className="text-right">
                    <p className="text-sm font-semibold">+971 4 888 8888</p>
                    <p className="text-muted text-xs">dubai@onezerozero.com</p>
                  </div>
                  <span className="text-gold mt-0.5">📞</span>
                </div>
                <div className="flex items-start gap-3 justify-end">
                  <div className="text-right">
                    <p className="text-sm font-semibold">Afternoon Tea: 3:00 PM – 5:30 PM</p>
                    <p className="text-sm font-semibold">Dinner: 7:00 PM – 12:00 AM</p>
                  </div>
                  <span className="text-gold mt-0.5">🕐</span>
                </div>
              </div>

              {/* CTA */}
              <a
                href="#"
                className="block w-full bg-gold text-white text-center py-4 rounded-lg font-semibold text-base tracking-wide hover:bg-amber-600 transition-colors duration-300"
              >
                ← &nbsp; Book a Table
              </a>
            </div>
          </motion.div>
        </div>
      </section>
      <Collection />
      

      {/* ───── Footer ───── */}
      <Footer />
    </main>
  );
}

export default App;