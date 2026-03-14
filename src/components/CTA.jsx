import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[40px] bg-gradient-to-br from-primary via-primary to-secondary p-12 md:p-24 overflow-hidden text-center shadow-2xl"
        >
          {/* Background Decorative Rings */}
          <div className="absolute -top-[50%] -right-[20%] w-[100%] h-[200%] border-[40px] border-white/5 rounded-full blur-[2px] pointer-events-none"></div>
          <div className="absolute -bottom-[50%] -left-[20%] w-[80%] h-[150%] border-[20px] border-accent/10 rounded-full blur-[2px] pointer-events-none"></div>

          <div className="relative z-10">
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-8">
              Ready To Train <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-green-300">Harder?</span>
            </h2>
            <p className="text-xl text-gray-300 font-medium mb-12 max-w-2xl mx-auto">
              Upgrade your workout wardrobe with our latest collection of premium, performance-driven gear. Available now.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-accent text-primary px-10 py-5 rounded-full font-bold text-xl hover:bg-white transition-all shadow-xl hover:shadow-accent/40"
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
