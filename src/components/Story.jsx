import { motion } from 'framer-motion';

const Story = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left Side: Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative rounded-[40px] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80" 
              alt="Athlete focused" 
              className="w-full h-[700px] object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute top-10 -left-10 w-[200px] h-[200px] bg-accent/10 rounded-full blur-3xl -z-10"></div>
        </motion.div>

        {/* Right Side: Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <div className="relative inline-block mb-6">
            <h2 className="text-5xl lg:text-6xl font-black text-primary leading-tight">
              Built For<br />Athletes
            </h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute -bottom-2 left-0 h-3 bg-accent/30 rounded-full"
            ></motion.div>
          </div>
          
          <div className="space-y-6 text-lg text-gray-500 leading-relaxed mb-10 font-medium">
            <p>
              Every stitch, seam, and fabric is engineered to elevate your potential. We blend the world's most <strong className="text-primary">breathable fabrics</strong> with advanced biomechanical design.
            </p>
            <p>
              Our endurance gear acts like a second skin, actively managing heat and moisture so you can focus entirely on performance engineering. It's not just apparel; it's your competitive advantage.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-4 bg-primary text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-primary/30"
          >
            Learn Our Story 
            <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;
