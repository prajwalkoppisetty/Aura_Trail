import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const heroSlides = [
  {
    id: 1,
    tag: "Latest Drop",
    title: "AeroKnit™",
    subtitle: "Pro Series",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1600",
  },
  {
    id: 2,
    tag: "Just In",
    title: "Velocity",
    subtitle: "Run Elite",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1600",
  },
  {
    id: 3,
    tag: "Trending",
    title: "Endurance",
    subtitle: "Tech Wear",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1600"
  }
];

const Hero = () => {
  return (
    <section className="relative pt-24 md:pt-36 pb-12 md:pb-24 overflow-hidden bg-background transition-colors duration-300 min-h-[100svh] flex flex-col justify-center">
      {/* Ultra-Premium Background Orbs */}
      <div className="absolute top-[-10%] right-[-5%] w-[300px] h-[300px] md:w-[700px] md:h-[700px] bg-accent/30 dark:bg-accent/20 rounded-full blur-[100px] md:blur-[120px] -z-10 mix-blend-multiply dark:mix-blend-screen opacity-70 animate-pulse delay-700"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[250px] h-[250px] md:w-[600px] md:h-[600px] bg-secondary/40 dark:bg-secondary/20 rounded-full blur-[100px] md:blur-[120px] -z-10 mix-blend-multiply dark:mix-blend-screen opacity-60 animate-pulse"></div>
      <div className="absolute top-[40%] left-[50%] w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-purple-600/10 dark:bg-purple-600/10 rounded-full blur-[100px] md:blur-[150px] -z-10 mix-blend-multiply dark:mix-blend-screen -translate-x-1/2 -translate-y-1/2"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 w-full flex flex-col items-center">
        
        {/* Mobile & Desktop Main Content Layout */}
        <div className="w-full relative max-w-7xl mx-auto">
          
          {/* HUGE HEADER TEXT BEHIND CONTENT */}
          <div className="absolute top-4 md:top-0 left-1/2 -translate-x-1/2 w-full text-center z-0 cursor-default select-none pointer-events-none overflow-hidden">
             <motion.h1 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-[22vw] leading-[0.75] font-black text-black/5 dark:text-white/5 uppercase tracking-tighter mix-blend-overlay"
              >
                HAEROS
             </motion.h1>
          </div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mt-12 md:mt-16">
            
            {/* Left Info: Text & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col items-center text-center lg:items-start lg:text-left order-2 lg:order-1 pt-6 lg:pt-0"
            >
              <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 shadow-sm backdrop-blur-xl mb-4 md:mb-8">
                <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent)] animate-pulse"></span>
                <span className="text-primary dark:text-white font-black text-[10px] md:text-sm tracking-widest uppercase">Engineered For Athletes</span>
              </div>
              
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-primary dark:text-white leading-[1.0] tracking-tighter mb-4 drop-shadow-sm">
                Push Beyond <br className="hidden sm:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-secondary to-accent bg-[length:200%_auto] animate-gradient block mt-1">Your Limits</span>
              </h2>
              
              <p className="text-sm sm:text-base md:text-xl text-text/70 dark:text-gray-300 max-w-lg leading-relaxed mb-6 md:mb-10 font-medium px-4 lg:px-0">
                Experience next-generation performance wear. Relentless innovation meets uncompromising aesthetic.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto px-4 lg:px-0">
                <motion.a
                  href="#gear"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-accent text-black w-full sm:w-auto px-8 py-4 sm:py-5 rounded-full font-black text-base md:text-lg hover:bg-white transition-all flex items-center justify-center gap-2 tracking-wide shadow-[0_0_15px_var(--accent)]"
                >
                  Explore Trending Gear
                </motion.a>
              </div>
            </motion.div>

            {/* Right Image Card - EXTREMELY PROMINENT Swiper */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative order-1 lg:order-2 w-full max-w-[400px] md:max-w-[500px] lg:max-w-[550px] mx-auto xl:ml-auto px-4 sm:px-0"
            >
              {/* Main Image framing */}
              <div className="relative aspect-[4/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl dark:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] border-4 md:border-8 border-white dark:border-white/10 bg-gray-100 dark:bg-black/50 group perspective-1000">
                <Swiper
                  modules={[Autoplay, EffectFade, Pagination]}
                  effect="fade"
                  fadeEffect={{ crossFade: true }}
                  autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                  }}
                  speed={800}
                  pagination={{
                    clickable: true,
                    el: '.swiper-pagination-hero',
                    bulletClass: 'swiper-pagination-bullet bg-white/40 w-8 md:w-12 h-1.5 rounded-full transition-all mx-1 cursor-pointer inline-block',
                    bulletActiveClass: '!bg-accent !w-12 md:!w-16 shadow-[0_0_10px_var(--accent)]',
                  }}
                  className="w-full h-full"
                >
                  {heroSlides.map((slide) => (
                    <SwiperSlide key={slide.id} className="w-full h-full relative">
                      <img 
                        src={slide.image} 
                        alt={slide.title} 
                        className="w-full h-full object-cover object-center md:object-top"
                      />
                      {/* Advanced Light & Dark Overlays that scale properly */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent"></div>
                      
                      {/* Image Overlay content */}
                      <div className="absolute inset-x-0 bottom-4 md:bottom-6 p-6 md:p-10 flex flex-col items-start z-20">
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          className="bg-accent text-black text-[9px] md:text-xs font-black tracking-widest uppercase px-3 py-1 md:px-4 md:py-1.5 rounded-full mb-3 shadow-[0_0_10px_var(--accent)] border border-accent/20"
                        >
                          {slide.tag}
                        </motion.div>
                        <motion.h3 
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 }}
                          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight"
                        >
                          {slide.title} <br/><span className="text-gray-300 font-bold text-2xl sm:text-3xl md:text-4xl">{slide.subtitle}</span>
                        </motion.h3>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className="swiper-pagination-hero absolute top-4 md:top-6 right-4 md:right-6 z-20 flex gap-1 scale-90 md:scale-100 origin-right"></div>
              </div>

              {/* Outstanding Floating Glass Badges */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-0 md:-right-10 top-12 md:top-24 bg-white/90 dark:bg-black/60 backdrop-blur-2xl px-4 md:px-6 py-3 md:py-5 rounded-2xl md:rounded-3xl shadow-xl dark:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] border border-black/5 dark:border-white/10 flex items-center gap-2 md:gap-4 z-10"
              >
                <div className="w-8 h-8 md:w-12 md:h-12 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center p-[2px]">
                  <div className="w-full h-full bg-primary dark:bg-black rounded-full flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-background dark:text-white w-4 h-4 md:w-6 md:h-6" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                  </div>
                </div>
                <div>
                  <p className="text-[9px] md:text-xs font-black text-text/50 dark:text-gray-400 uppercase tracking-widest leading-none mb-1">Material</p>
                  <p className="font-black text-primary dark:text-white text-xs md:text-lg leading-none">AeroKnit™</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute left-0 md:-left-12 bottom-16 md:bottom-32 bg-white/90 dark:bg-black/60 backdrop-blur-2xl px-4 md:px-6 py-3 md:py-5 rounded-2xl md:rounded-3xl shadow-xl dark:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] border border-black/5 dark:border-white/10 flex items-center gap-2 md:gap-4 z-10 delay-700"
              >
                <div className="flex -space-x-2 md:-space-x-3">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80" className="w-6 h-6 md:w-10 md:h-10 rounded-full border border-white dark:border-black object-cover shadow-lg" alt="Athlete" />
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80" className="w-6 h-6 md:w-10 md:h-10 rounded-full border border-white dark:border-black object-cover shadow-lg" alt="Athlete" />
                  <div className="w-6 h-6 md:w-10 md:h-10 rounded-full border border-white dark:border-black bg-primary dark:bg-white flex items-center justify-center text-[8px] md:text-xs font-black text-white dark:text-black shadow-lg">+10k</div>
                </div>
                <div>
                  <p className="font-black text-primary dark:text-white text-xs md:text-lg pr-1 md:pr-2 leading-none">Athletes<br/><span className="text-[8px] md:text-xs text-accent">Worldwide</span></p>
                </div>
              </motion.div>

            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
