import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section className="py-16 md:py-24 px-4 md:px-6 bg-background dark:bg-black/40 overflow-hidden transition-colors duration-300 text-center">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[32px] md:rounded-[40px] bg-gradient-to-br from-gray-900 via-black to-gray-900 dark:from-black dark:via-black dark:to-zinc-900 overflow-hidden shadow-2xl p-10 md:p-20 border border-gray-800 dark:border-white/10"
        >
          {/* Background Decorative Rings */}
          <div className="absolute -top-[50%] -right-[20%] w-[100%] h-[200%] border-[20px] md:border-[40px] border-white/5 rounded-full blur-[2px] pointer-events-none"></div>
          <div className="absolute -bottom-[50%] -left-[20%] w-[80%] h-[150%] border-[10px] md:border-[20px] border-accent/20 rounded-full blur-[2px] pointer-events-none"></div>

          <div className="relative z-10 w-full flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-white tracking-tight mb-4 md:mb-8 leading-tight">
              Ready To Train <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-green-500">Harder?</span>
            </h2>
            <p className="text-base md:text-xl text-gray-300 font-medium mb-8 md:mb-12 max-w-2xl mx-auto">
              Upgrade your workout wardrobe with our latest collection of premium, performance-driven gear. Available now.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-accent text-black w-full sm:w-auto px-8 py-4 sm:px-10 sm:py-5 rounded-full font-black text-lg md:text-xl hover:bg-white transition-all shadow-[0_0_20px_rgba(187,221,0,0.3)] hover:shadow-[0_0_30px_rgba(187,221,0,0.5)] border border-transparent"
            >
              Shop The Collection
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
