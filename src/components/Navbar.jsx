import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, Moon, Sun } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return true;
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const navLinks = ['Gear', 'Collections', 'Community'];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
      className={`fixed w-full top-0 z-[100] transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-black/5 dark:border-white/5 py-4 shadow-sm' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center relative">
        {/* Logo */}
        <div className={`text-2xl font-black tracking-tighter cursor-pointer transition-colors duration-300 ${isScrolled || isDark ? 'text-primary' : 'text-primary dark:text-white'}`}>
          HAEROS<span className="text-accent">.</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-1 lg:space-x-2 items-center bg-white/10 dark:bg-white/5 px-2 py-1.5 rounded-full backdrop-blur-md border border-black/5 dark:border-white/10 absolute left-1/2 -translate-x-1/2 shadow-lg">
          {navLinks.map((link) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase().replace(' ', '-')}`}
              className="px-4 py-2 text-sm font-bold text-gray-800 dark:text-white/90 hover:text-accent dark:hover:text-accent transition-colors relative group rounded-full hover:bg-black/5 dark:hover:bg-white/5"
              whileHover={{ scale: 1.05 }}
            >
              {link}
            </motion.a>
          ))}
        </div>

        {/* CTA & Icons */}
        <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
          <button 
            onClick={toggleTheme}
            className={`p-2.5 rounded-full transition-colors border ${isScrolled ? 'bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-primary dark:text-white hover:bg-black/10 dark:hover:bg-white/10' : 'bg-black/10 dark:bg-white/10 border-transparent text-primary dark:text-white hover:bg-black/20 dark:hover:bg-white/20 backdrop-blur-md'}`}
            aria-label="Toggle Dark Mode"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <button className={`p-2.5 rounded-full transition-colors border relative ${isScrolled ? 'bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-primary dark:text-white hover:bg-black/10 dark:hover:bg-white/10' : 'bg-black/10 dark:bg-white/10 border-transparent text-primary dark:text-white hover:bg-black/20 dark:hover:bg-white/20 backdrop-blur-md'}`}>
            <ShoppingCart size={18} />
            <span className="absolute -top-1 -right-1 bg-accent text-black text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-md">2</span>
          </button>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(187, 221, 0, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary dark:bg-white text-background dark:text-black border border-transparent px-6 lg:px-7 py-2.5 rounded-full font-black text-sm transition-all shadow-lg"
          >
            Shop Now
          </motion.button>
        </div>

        {/* Mobile Toggle Icons & Menu Button */}
        <div className="md:hidden flex items-center space-x-3">
          <button onClick={toggleTheme} className={`p-2 rounded-full ${isScrolled ? 'text-primary' : 'text-primary dark:text-white'} bg-black/5 dark:bg-white/10 backdrop-blur-sm`}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className={`p-2 rounded-full relative ${isScrolled ? 'text-primary' : 'text-primary dark:text-white'} bg-black/5 dark:bg-white/10 backdrop-blur-sm`}>
            <ShoppingCart size={18} />
            <span className="absolute -top-1 -right-1 bg-accent text-black text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">2</span>
          </button>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className={`p-2 rounded-full ${isScrolled ? 'bg-primary dark:bg-white text-white dark:text-black' : 'bg-primary dark:bg-white text-white dark:text-black'} shadow-lg`}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white/95 dark:bg-black/95 backdrop-blur-2xl border-b border-black/10 dark:border-white/10 shadow-2xl absolute w-full left-0 top-full overflow-hidden"
          >
            <div className="flex flex-col items-center py-8 space-y-6 px-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + (idx * 0.05) }}
                  href={`#${link.toLowerCase().replace(' ', '-')}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-black text-primary dark:text-white hover:text-accent transition-colors w-full text-center py-2 border-b border-black/5 dark:border-white/5"
                >
                  {link}
                </motion.a>
              ))}
              <motion.button 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="bg-accent text-black w-full py-4 rounded-2xl font-black text-xl shadow-[0_10px_30px_rgba(187,221,0,0.3)] mt-4"
              >
                Shop Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
