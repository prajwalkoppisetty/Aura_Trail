import { Facebook, Twitter, Instagram, Youtube, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary dark:bg-black text-gray-400 pt-16 md:pt-24 pb-8 md:pb-12 font-medium border-t border-black/10 dark:border-white/5 transition-colors duration-300" id="contact">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12 md:mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <div className="text-3xl font-black tracking-tighter text-white mb-4 md:mb-6">
              HAEROS<span className="text-accent">.</span>
            </div>
            <p className="mb-6 md:mb-8 text-sm md:text-base max-w-sm leading-relaxed">
              Premium performance sportswear engineered for athletes who demand the absolute best from themselves and their gear.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-black transition-all duration-300 mb-2 md:mb-0">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Cols */}
          <div>
            <h4 className="text-white font-bold mb-4 md:mb-6 text-lg">Shop</h4>
            <ul className="space-y-3 md:space-y-4">
              {['New Arrivals', 'Mens', 'Womens', 'Accessories', 'Sale'].map(link => (
                <li key={link}><a href="#" className="text-sm md:text-base hover:text-accent transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 md:mb-6 text-lg">Support</h4>
            <ul className="space-y-3 md:space-y-4">
              {['Contact Us', 'FAQ', 'Shipping Returns', 'Track Order', 'Size Guide'].map(link => (
                <li key={link}><a href="#" className="text-sm md:text-base hover:text-accent transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* Newsletter Col */}
          <div className="lg:col-span-1">
            <h4 className="text-white font-bold mb-4 md:mb-6 text-lg">Stay Updated</h4>
            <p className="mb-4 text-xs md:text-sm">Join our newsletter for exclusive drops and athlete insights.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white/5 border border-white/10 rounded-full py-3 md:py-3.5 px-6 text-white placeholder:text-gray-500 text-sm focus:outline-none focus:border-accent transition-colors pr-12"
              />
              <button type="submit" className="absolute right-1.5 top-1.5 md:right-2 md:top-2 p-1.5 bg-accent text-primary rounded-full hover:bg-white transition-colors">
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-sm text-center md:text-left">
          <p>&copy; {new Date().getFullYear()} HAEROS Athletics. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
