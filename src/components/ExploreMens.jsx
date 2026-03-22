import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const ExploreMens = () => {
  return (
    <section className="py-8 md:py-16 bg-background transition-colors duration-300 relative overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl h-[150px] bg-accent/5 dark:bg-accent/10 blur-[80px] rounded-full pointer-events-none -z-10"></div>
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-8"
        >
          <span className="text-text/50 dark:text-gray-400 font-bold tracking-widest uppercase text-xs md:text-sm mb-2 block">Category</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-primary mb-2">
            Explore Men's Apparel
          </h2>
        </motion.div>
        
        <div className="flex flex-row gap-4 sm:gap-6 w-full max-w-md justify-center">
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group flex-1 bg-primary dark:bg-white text-background dark:text-black py-4 sm:py-5 px-6 rounded-2xl md:rounded-3xl font-black text-lg md:text-xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-accent translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
            <span className="relative z-10 group-hover:text-black transition-colors">Tops</span>
            <ArrowRight size={20} className="relative z-10 group-hover:text-black transition-colors group-hover:translate-x-1 duration-300" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group flex-1 bg-black/5 dark:bg-white/10 text-primary dark:text-white border border-black/10 dark:border-white/20 py-4 sm:py-5 px-6 rounded-2xl md:rounded-3xl font-black text-lg md:text-xl shadow-md hover:shadow-xl hover:bg-black/10 dark:hover:bg-white/20 transition-all backdrop-blur-md flex items-center justify-center gap-2 overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-secondary translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
            <span className="relative z-10 group-hover:text-black transition-colors">Bottoms</span>
            <ArrowRight size={20} className="relative z-10 group-hover:text-black transition-colors group-hover:translate-x-1 duration-300" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default ExploreMens;
