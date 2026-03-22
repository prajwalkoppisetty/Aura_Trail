import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const VideoSection = () => {
  const cards = [
    {
      title: "Urban Training",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80"
    },
    {
      title: "Mountain Running",
      image: "https://images.unsplash.com/photo-1502224562085-639556652f33?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-background transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="relative rounded-3xl md:rounded-[40px] overflow-hidden group cursor-pointer aspect-[4/3] md:aspect-[16/10] shadow-xl shadow-black/5 dark:shadow-black/40 border border-black/5 dark:border-white/10"
            >
              <img 
                src={card.image} 
                alt={card.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/20 dark:bg-black/40 group-hover:bg-primary/40 dark:group-hover:bg-black/60 transition-colors duration-500"></div>
              
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div 
                  className="w-16 h-16 md:w-20 md:h-20 bg-white/30 backdrop-blur-md border outline outline-[1px] outline-offset-[6px] md:outline-offset-[8px] outline-white/20 border-white/50 rounded-full flex items-center justify-center text-white mb-4 md:mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:border-accent group-hover:outline-accent/30 transition-all duration-300 shadow-xl"
                >
                  <Play size={24} className="md:w-8 md:h-8 ml-1.5 md:ml-2" fill="currentColor" />
                </motion.div>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-white tracking-wide">{card.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
