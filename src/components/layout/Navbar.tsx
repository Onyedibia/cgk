import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Landmark } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Sermons & Bible Study', path: '/sermons' },
    { name: 'Groups & Ministries', path: '/ministries' },
    { name: 'Diocesan Activities', path: '/diocese' },
    { name: 'Contact', path: '/#contact' },
    { name: 'Give', path: '/give' },
    { name: 'Join Us', path: '/join' },
  ];

  return (
    <nav id="top-nav" className="sticky top-0 z-50 bg-white text-text shadow-sm border-b border-secondary/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 burgundy-fill flex items-center justify-center rounded-sm">
                <span className="text-[#C5A059] font-bold text-xl">CGK</span>
            </div>
            <div className="flex flex-col">
              <span className="serif-display font-bold text-lg tracking-tight">Chapel of Grace & Knowledge</span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-secondary">Est. 2025 • Anglican Communion</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-xs font-bold uppercase tracking-wider transition-colors hover:text-primary",
                  location.pathname === link.path ? "text-primary border-b-2 border-primary pb-1" : "text-text/70"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/admin" 
              className="bg-accent text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm hover:bg-primary transition-all shadow-md"
            >
              Member Portal
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-secondary hover:text-white transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-primary border-t border-secondary/20"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-serif font-medium hover:bg-white/10"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
