import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const collections = [
  { id: 1, title: 'Running', image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 2, title: 'Training', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 3, title: 'Gym', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 4, title: 'Outdoor', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 5, title: 'Recovery', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
];

const CollectionCarousel = () => {
  return (
    <section className="py-16 md:py-24 bg-background transition-colors duration-300 overflow-hidden" id="collections">
      <div className="container mx-auto px-6 mb-8 md:mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-center md:text-left">
        <div className="w-full md:w-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-primary mb-2 md:mb-3">Featured Collections</h2>
          <p className="text-text/60 dark:text-gray-400 font-medium text-sm md:text-base">Curated gear for every type of athlete.</p>
        </div>
        <div className="hidden md:flex gap-4">
          <button className="swiper-button-prev-custom w-12 h-12 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-white/10 text-primary transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <button className="swiper-button-next-custom w-12 h-12 rounded-full bg-primary dark:bg-white text-background dark:text-black flex items-center justify-center hover:bg-black dark:hover:bg-gray-200 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-6 pb-10">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={16}
          slidesPerView={1.1}
          centeredSlides={false}
          pagination={{ clickable: true, el: '.swiper-pagination-collections', bulletClass: 'swiper-pagination-bullet bg-primary/20 dark:bg-white/30 w-2 h-2 rounded-full transition-all inline-block mx-1', bulletActiveClass: '!bg-accent !w-6' }}
          navigation={{
            prevEl: '.swiper-button-prev-custom',
            nextEl: '.swiper-button-next-custom',
          }}
          breakpoints={{
            480: { slidesPerView: 1.5, spaceBetween: 20 },
            768: { slidesPerView: 2.2, spaceBetween: 24 },
            1024: { slidesPerView: 3.5 },
            1280: { slidesPerView: 4.2 },
          }}
          className="!overflow-visible"
        >
          {collections.map((item) => (
            <SwiperSlide key={item.id} className="h-full">
              <motion.div 
                className="group relative h-[400px] md:h-[450px] lg:h-[500px] rounded-[24px] md:rounded-[32px] overflow-hidden cursor-pointer w-full shadow-lg shadow-black/5 dark:shadow-black/40 border border-black/5 dark:border-white/10"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-300"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex items-end justify-between">
                  <h3 className="text-2xl md:text-3xl font-black text-white tracking-wide">{item.title}</h3>
                  <button className="bg-white text-black p-3 rounded-full opacity-100 md:opacity-0 md:-translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </button>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="swiper-pagination-collections flex md:hidden justify-center items-center mt-8"></div>
      </div>
    </section>
  );
};

export default CollectionCarousel;
