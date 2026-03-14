import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-28 pb-16 overflow-hidden flex items-center bg-gradient-to-br from-background to-[#E5E7EB]">
      {/* Background Blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Side Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8 relative z-10"
        >
          <div className="inline-block py-1.5 px-4 rounded-full bg-white/60 border border-white/40 shadow-sm">
            <span className="text-secondary font-semibold text-sm tracking-wide uppercase">New Era of Athletics</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-primary leading-[1.1] tracking-tight">
            Engineered For \n<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Performance</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed">
            Push your limits with our next-generation athletic clothing. Designed with cutting-edge fabric technology for maximum endurance and mobility.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-primary/30 transition-all flex items-center justify-center gap-2"
            >
              Explore Collection
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary border border-gray-200 px-8 py-4 rounded-full font-bold text-lg hover:border-text hover:bg-gray-50 transition-all shadow-sm flex items-center justify-center gap-2"
            >
              View Athletes
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4V8z"/></svg>
            </motion.button>
          </div>
        </motion.div>

        {/* Right Side Image Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative z-10 hidden lg:block"
        >
          <div className="relative rounded-[40px] overflow-hidden shadow-2xl shadow-primary/20 bg-white p-2 border border-white/60">
            <img 
              src="https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80" 
              alt="Athlete training" 
              className="w-full h-[600px] object-cover rounded-[32px]"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-2 rounded-[32px] bg-gradient-to-t from-primary/60 via-transparent to-transparent pointer-events-none"></div>
          </div>

          {/* Floating Micro Cards */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-12 top-24 glassmorphism px-6 py-4 rounded-2xl shadow-xl flex items-center gap-4"
          >
            <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase">Latest Release</p>
              <p className="font-bold text-primary">New Drop</p>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -right-8 bottom-32 glassmorphism px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3"
          >
            <div className="p-2 bg-secondary/10 rounded-full text-secondary">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <div>
              <p className="font-bold text-primary">Performance Fabric</p>
              <p className="text-xs text-gray-500 font-medium">Ultra-breathable</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
