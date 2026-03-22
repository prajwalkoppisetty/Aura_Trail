import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';

const products = [
  { id: 1, name: 'AeroKnit Pro Top', price: '$85', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'Velocity Run Shorts', price: '$65', image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'Endurance Tech Tights', price: '$110', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Stealth Training Jacket', price: '$140', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
];

const Products = () => {
  return (
    <section className="py-16 md:py-24 bg-background transition-colors duration-300 overflow-hidden" id="gear">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-primary mb-2">Trending Gear</h2>
            <p className="text-text/60 dark:text-gray-400 font-medium text-sm md:text-base">Engineered for your best performance.</p>
          </div>
          <button className="text-primary font-bold hover:text-accent transition-colors flex items-center gap-2">
            View All <ShoppingBag size={18} />
          </button>
        </div>

        {/* Mobile Horizontal Scroll to save vertical space */}
        <div className="flex overflow-x-auto pb-8 -mx-6 px-6 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible md:pb-0 md:mx-0 md:px-0 gap-6 md:gap-8 snap-x">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-3xl p-3 md:p-4 shadow-sm hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/50 transition-all group min-w-[260px] md:min-w-0 snap-center"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gray-100 dark:bg-black/30 mb-4 md:mb-6">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal" />
                <button className="absolute top-3 right-3 p-2 bg-white/70 dark:bg-black/50 backdrop-blur-md rounded-full text-gray-500 dark:text-gray-300 hover:text-red-500 hover:bg-white transition-colors border border-white/40 dark:border-white/10">
                  <Heart size={18} />
                </button>
                <div className="absolute inset-0 bg-primary/20 dark:bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="absolute inset-x-0 bottom-4 flex justify-center opacity-100 md:opacity-0 group-hover:opacity-100 transition-all translate-y-0 md:translate-y-4 group-hover:translate-y-0 px-4">
                  <button className="w-full bg-primary dark:bg-accent text-white dark:text-black py-3 rounded-xl font-bold opacity-95 hover:opacity-100 shadow-xl flex items-center justify-center gap-2">
                    <ShoppingBag size={18} /> Add to Cart
                  </button>
                </div>
              </div>
              
              <div className="px-2">
                <h3 className="text-base md:text-lg font-bold text-primary mb-1">{product.name}</h3>
                <p className="text-accent font-bold">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
