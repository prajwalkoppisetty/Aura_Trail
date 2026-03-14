import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const products = [
  { id: 1, name: 'AeroKnit Pro Top', price: '$85', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'Velocity Run Shorts', price: '$65', image: 'https://images.unsplash.com/photo-1618354691438-25af04751494?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'Endurance Tech Tights', price: '$110', image: 'https://images.unsplash.com/photo-1632149877166-f75d49000351?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Stealth Training Jacket', price: '$140', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
];

const Products = () => {
  return (
    <section className="py-24 bg-background" id="gear">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black text-primary mb-2">Trending Gear</h2>
            <p className="text-gray-500 font-medium">Engineered for your best performance.</p>
          </div>
          <button className="hidden md:block text-primary font-bold hover:text-accent transition-colors border-b-2 border-transparent hover:border-accent">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all group"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gray-100 mb-6">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                <button className="absolute top-4 right-4 p-2 bg-white/70 backdrop-blur-md rounded-full text-gray-400 hover:text-red-500 hover:bg-white transition-colors">
                  <Heart size={20} />
                </button>
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="absolute inset-x-0 bottom-4 flex justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 px-4">
                  <button className="w-full bg-primary text-white py-3 rounded-xl font-semibold opacity-90 hover:opacity-100 shadow-lg">
                    Add to Cart
                  </button>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-primary mb-1">{product.name}</h3>
                <p className="text-gray-500 font-medium">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
