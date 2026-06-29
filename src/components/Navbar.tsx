/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ShoppingBag, Sparkles, Scissors, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onStylistClick: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  activeCatalogTab: 'all' | 'mens' | 'womens' | 'accessories';
  setActiveCatalogTab: (tab: 'all' | 'mens' | 'womens' | 'accessories') => void;
}

export default function Navbar({
  cartCount,
  onCartClick,
  onStylistClick,
  activeSection,
  setActiveSection,
  activeCatalogTab,
  setActiveCatalogTab,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const leftNavItems = [
    { id: 'mens', label: 'Men', type: 'category' as const, tab: 'mens' as const },
    { id: 'womens', label: 'Women', type: 'category' as const, tab: 'womens' as const },
    { id: 'lookbook', label: 'Lookbook', type: 'section' as const },
    { id: 'atelier', label: 'Atelier', type: 'section' as const },
    { id: 'heritage', label: 'Heritage', type: 'section' as const },
  ];

  const handleNavClick = (item: typeof leftNavItems[number]) => {
    if (item.type === 'category') {
      setActiveCatalogTab(item.tab);
      setActiveSection('collection');
    } else {
      setActiveSection(item.id);
    }
    setMobileMenuOpen(false);
    window.scrollTo({
      top: 0,
      behavior: 'auto',
    });
  };

  const handleLogoClick = () => {
    setActiveSection('home');
    setMobileMenuOpen(false);
    window.scrollTo({
      top: 0,
      behavior: 'auto',
    });
  };

  const isItemActive = (item: typeof leftNavItems[number]) => {
    if (item.type === 'category') {
      return activeSection === 'collection' && activeCatalogTab === item.tab;
    }
    return activeSection === item.id;
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#fcfbf9]/95 backdrop-blur-md shadow-sm border-b border-[#e6e2da] py-0'
            : 'bg-transparent py-0.5'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        id="main-nav"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative h-5">
          {/* Left Side: Navigation Links (Desktop) & Menu button (Mobile) */}
          <div className="flex-1 flex items-center justify-start">
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-1.5 text-[#2c2c2c] hover:text-[#c5a059] transition-colors focus:outline-none -ml-2"
              aria-label="Open mobile menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav className="hidden md:flex items-center space-x-4 lg:space-x-6" id="desktop-nav-links">
              {leftNavItems.map((item) => (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item)}
                  className="relative py-0.5 text-[10px] lg:text-[11px] font-sans font-medium tracking-[0.2em] uppercase cursor-pointer text-[#2c2c2c] transition-colors duration-300 hover:text-[#c5a059] focus:outline-none whitespace-nowrap"
                >
                  {item.label}
                  {isItemActive(item) && (
                    <motion.span
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 w-full h-[1.2px] bg-[#c5a059]"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Center Side: Logo (Centered on Desktop & Mobile) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center pointer-events-auto">
            <button
              id="brand-logo-btn"
              onClick={handleLogoClick}
              className="text-base sm:text-lg font-serif tracking-[0.3em] font-normal text-[#1c1c1c] hover:opacity-80 transition-opacity focus:outline-none focus:ring-0 leading-none"
            >
              ZEGNA
            </button>
            <span className="text-[5.5px] font-mono uppercase tracking-[0.3em] text-[#8e8a82] mt-0.5 leading-none">
              Est. 1910
            </span>
          </div>

          {/* Right Side: Icons (Atelier, Stylist, Cart) with NO text */}
          <div className="flex-1 flex items-center justify-end space-x-0.5 sm:space-x-1.5" id="nav-actions">
            {/* Atelier Quick Icon Button */}
            <button
              id="atelier-shortcut-btn"
              onClick={() => {
                setActiveSection('atelier');
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              className={`p-1.5 relative rounded-full hover:bg-[#e6e2da]/40 transition-all duration-300 focus:outline-none ${
                activeSection === 'atelier' ? 'text-[#c5a059]' : 'text-[#2c2c2c] hover:text-[#c5a059]'
              }`}
              title="Tailoring Atelier"
            >
              <Scissors className="w-4 h-4" />
            </button>

            {/* Stylist Toggle */}
            <button
              id="stylist-companion-btn"
              onClick={onStylistClick}
              className="p-1.5 relative rounded-full hover:bg-[#e6e2da]/40 text-[#2c2c2c] hover:text-[#c5a059] transition-all duration-300 focus:outline-none"
              title="Personal Stylist Companion"
            >
              <Sparkles className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#c5a059] rounded-full ring-1 ring-[#fcfbf9] animate-pulse" />
            </button>

            {/* Cart Icon */}
            <button
              id="cart-drawer-trigger-btn"
              onClick={onCartClick}
              className="p-1.5 relative rounded-full hover:bg-[#e6e2da]/40 text-[#2c2c2c] hover:text-[#c5a059] transition-all duration-300 focus:outline-none"
              title="View Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 min-w-[14px] h-[14px] px-0.5 bg-[#1a2436] text-[#fcfbf9] text-[8px] font-mono font-bold flex items-center justify-center rounded-full border border-[#fcfbf9]"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Sidebar Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50 md:hidden"
            />

            {/* Sidebar panel */}
            <motion.div
              id="mobile-nav-panel"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
              className="fixed inset-y-0 left-0 w-[80%] max-w-[320px] bg-[#fcfbf9] z-50 shadow-2xl flex flex-col p-6 md:hidden"
            >
              <div className="flex items-center justify-between pb-6 border-b border-[#e6e2da]">
                <button 
                  onClick={handleLogoClick}
                  className="text-left focus:outline-none"
                >
                  <span className="text-xl font-serif tracking-[0.2em] font-normal text-[#1c1c1c]">ZEGNA</span>
                  <div className="text-[8px] font-mono uppercase tracking-[0.2em] text-[#8e8a82]">Est. 1910</div>
                </button>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-[#e6e2da]/30 text-[#2c2c2c]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 py-8 space-y-6">
                {leftNavItems.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    id={`mobile-nav-link-${item.id}`}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    onClick={() => handleNavClick(item)}
                    className={`block w-full text-left py-2 text-base font-sans tracking-widest uppercase ${
                      isItemActive(item) ? 'text-[#c5a059] font-semibold' : 'text-[#2c2c2c]'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>

              <div className="pt-6 border-t border-[#e6e2da] space-y-4">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onStylistClick();
                  }}
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-[#c5a059] text-white rounded-lg text-sm uppercase tracking-widest font-medium"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Personal Stylist</span>
                </button>
                <div className="text-center text-[10px] font-mono text-[#8e8a82]">
                  Premium Tailoring since 1910
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
