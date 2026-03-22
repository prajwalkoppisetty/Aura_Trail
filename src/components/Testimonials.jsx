import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';

import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    sport: "Pro Runner",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    quote: "The AeroKnit top completely changed my marathon times. It's incredibly breathable and moves with me."
  },
  {
    id: 2,
    name: "Marcus Cole",
    sport: "CrossFit Athlete",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    quote: "Durability meets comfort. I've put this gear through hell and it still looks and feels brand new."
  },
  {
    id: 3,
    name: "Elena Rostova",
    sport: "Gymnast",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    quote: "The seamless tights provide the perfect compression without restricting any of my movements. Pure perfection."
  },
  {
    id: 4,
    name: "David Kim",
    sport: "Triathlete",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    quote: "From the water to the bike to the run, their transition gear is unmatched in the industry."
  }
];

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24 bg-primary dark:bg-black relative overflow-hidden transition-colors duration-300" id="athletes">
      {/* Decorative Gradients */}
      <div className="absolute top-1/2 left-0 w-64 md:w-96 h-64 md:h-96 bg-accent/20 rounded-full blur-[80px] md:blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute top-1/2 right-0 w-64 md:w-96 h-64 md:h-96 bg-secondary/20 rounded-full blur-[80px] md:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-6 mb-10 md:mb-16 relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-3">Trusted By Pros</h2>
        <p className="text-gray-400 font-medium text-sm md:text-lg max-w-2xl mx-auto">Don't just take our word for it. See what top athletes have to say.</p>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <Swiper
          modules={[Pagination]}
          spaceBetween={20}
          slidesPerView={1.1}
          centeredSlides={true}
          pagination={{ clickable: true, el: '.swiper-pagination-custom', bulletClass: 'swiper-pagination-bullet bg-white/30 w-2.5 h-2.5 inline-block mx-1 rounded-full transition-all', bulletActiveClass: '!bg-accent !w-6' }}
          breakpoints={{
            640: { slidesPerView: 1.5, centeredSlides: false },
            768: { slidesPerView: 2, spaceBetween: 32, centeredSlides: false },
            1280: { slidesPerView: 3, centeredSlides: false },
          }}
          className="pb-12"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <motion.div 
                className="bg-white/5 dark:bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-[28px] md:rounded-[40px] shadow-2xl h-full flex flex-col justify-between"
                whileHover={{ y: -5 }}
              >
                <div>
                  <div className="text-accent mb-4 md:mb-6 text-4xl">"</div>
                  <p className="text-base md:text-xl text-gray-200 leading-relaxed font-medium md:font-sans mb-8">
                    {t.quote}
                  </p>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src={t.image} alt={t.name} className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover border-2 border-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base md:text-lg">{t.name}</h4>
                    <p className="text-xs md:text-sm font-medium text-accent uppercase tracking-wider">{t.sport}</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="swiper-pagination-custom flex justify-center items-center mt-2"></div>
      </div>
    </section>
  );
};

export default Testimonials;
