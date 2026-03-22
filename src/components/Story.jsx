import { motion } from 'framer-motion';

const Story = () => {
  return (
    <section className="py-16 md:py-24 bg-background transition-colors duration-300 overflow-hidden relative">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Left Side: Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative order-2 md:order-1"
        >
          <div className="relative rounded-t-full rounded-b-[40px] md:rounded-[40px] overflow-hidden shadow-2xl border border-black/5 dark:border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80" 
              alt="Athlete focused" 
              className="w-full h-[400px] md:h-[600px] lg:h-[700px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent mix-blend-multiply dark:opacity-80"></div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-[200px] md:w-[300px] h-[200px] md:h-[300px] bg-secondary/20 dark:bg-secondary/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute top-10 -left-10 w-[150px] md:w-[200px] h-[150px] md:h-[200px] bg-accent/20 dark:bg-accent/10 rounded-full blur-3xl -z-10"></div>
        </motion.div>

        {/* Right Side: Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-xl order-1 md:order-2 text-center md:text-left"
        >
          <div className="relative inline-block mb-6 md:mb-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-primary leading-[1.1]">
              Built For<br className="hidden md:block"/> Athletes
            </h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute -bottom-2 left-0 h-2 md:h-3 bg-accent/30 rounded-full"
            ></motion.div>
          </div>
          
          <div className="space-y-4 md:space-y-6 text-base md:text-lg text-text/70 dark:text-gray-300 leading-relaxed mb-8 md:mb-10 font-medium">
            <p>
              Every stitch, seam, and fabric is engineered to elevate your potential. We blend the world's most <strong className="text-text dark:text-white font-bold">breathable fabrics</strong> with advanced biomechanical design.
            </p>
            <p>
              Our endurance gear acts like a second skin, actively managing heat and moisture so you can focus entirely on performance engineering.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center gap-4 bg-primary dark:bg-white text-background dark:text-black px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg transition-all shadow-xl hover:shadow-primary/30 mx-auto md:mx-0"
          >
            Learn Our Story 
            <span className="w-8 h-8 rounded-full bg-white/20 dark:bg-black/10 flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;
