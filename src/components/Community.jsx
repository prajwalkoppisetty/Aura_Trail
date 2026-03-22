import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Community = () => {
  const images = [
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1526506114642-990e75a06dcd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1550345332-09e3ac987658?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1594882645126-14020914d58d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1483721310020-03333e577078?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  ];

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-black/40 transition-colors duration-300">
      <div className="container mx-auto px-6 text-center mb-8 md:mb-12">
        <h2 className="text-3xl md:text-5xl font-black text-primary mb-2 md:mb-4">#MoveWithUs</h2>
        <p className="text-text/70 dark:text-gray-400 font-medium text-sm md:text-lg">Join the community. Tag your workouts to be featured.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-4 px-2 md:px-6">
        {images.map((src, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group relative aspect-square overflow-hidden cursor-pointer rounded-2xl md:rounded-3xl border border-black/5 dark:border-white/10"
          >
            <img 
              src={src} 
              alt="Community workout" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <motion.div 
                className="text-white scale-0 group-hover:scale-100 transition-transform duration-300 delay-100 flex flex-col items-center"
              >
                <Heart size={28} fill="white" className="mb-2 md:w-8 md:h-8" />
                <span className="font-bold text-sm md:text-base">2.4k</span>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Community;
