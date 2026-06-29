/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

interface HeroProps {
  onSectionChange: (section: string) => void;
  setActiveCatalogTab: (tab: 'all' | 'mens' | 'womens' | 'accessories') => void;
}

export default function Hero({ onSectionChange, setActiveCatalogTab }: HeroProps) {
  const categories = [
    {
      id: 'mens',
      label: 'Men',
      image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1200',
      action: () => {
        setActiveCatalogTab('mens');
        onSectionChange('collection');
      },
      className: 'col-span-1 md:col-span-2 h-[45vh] md:h-[55vh]',
    },
    {
      id: 'womens',
      label: 'Women',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200',
      action: () => {
        setActiveCatalogTab('womens');
        onSectionChange('collection');
      },
      className: 'col-span-1 md:col-span-1 h-[45vh] md:h-[55vh]',
    },
    {
      id: 'lookbook',
      label: 'Lookbook',
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200',
      action: () => {
        onSectionChange('lookbook');
      },
      className: 'col-span-1 md:col-span-1 h-[40vh] md:h-[42vh]',
    },
    {
      id: 'atelier',
      label: 'Atelier',
      image: 'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=1200',
      action: () => {
        onSectionChange('atelier');
      },
      className: 'col-span-1 md:col-span-1 h-[40vh] md:h-[42vh]',
    },
    {
      id: 'heritage',
      label: 'Heritage',
      image: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200',
      action: () => {
        onSectionChange('heritage');
      },
      className: 'col-span-1 md:col-span-1 h-[40vh] md:h-[42vh]',
    },
    {
      id: 'accessories',
      label: 'Accessories',
      image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=1200',
      action: () => {
        setActiveCatalogTab('accessories');
        onSectionChange('collection');
      },
      className: 'col-span-1 md:col-span-3 h-[45vh] md:h-[48vh]',
    },
  ];

  return (
    <div className="w-full h-full overflow-y-auto scrollbar-none bg-[#fcfbf9]">
      <section
        id="home"
        className="w-full grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[#e6e2da]"
      >
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.id}
            id={`hero-panel-${cat.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: idx * 0.05, ease: 'easeOut' }}
            onClick={cat.action}
            className={`group relative overflow-hidden rounded-none cursor-pointer flex items-center justify-center bg-[#f7f5f0] ${cat.className}`}
          >
            {/* Main Background Image - Clean with zero text by default */}
            <motion.img
              src={cat.image}
              alt={`Zegna ${cat.label} Editorial`}
              className="absolute inset-0 w-full h-full object-cover select-none transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.03]"
              referrerPolicy="no-referrer"
            />

            {/* Subtle premium dark overlay that highlights slightly more on hover */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors duration-500 ease-out" />

            {/* Elegant, slide-up interactive label that reveals on hover */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 pointer-events-none transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-[400ms] ease-out">
              <span className="text-[#fcfbf9] text-xs sm:text-sm font-sans font-light tracking-[0.35em] uppercase text-shadow flex items-center space-x-1.5">
                <span>{cat.label}</span>
                <span className="text-[#c5a059] text-[10px] sm:text-xs">→</span>
              </span>
              
              {/* Elegant thin luxury gold line */}
              <div className="w-6 h-[1px] bg-[#c5a059] mt-1.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-75 origin-center" />
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
