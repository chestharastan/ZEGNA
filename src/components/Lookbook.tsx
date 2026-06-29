/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Plus, ExternalLink } from 'lucide-react';
import { SAMPLE_LOOKBOOK, PRODUCTS } from '../data';
import { Product } from '../types';

interface LookbookProps {
  onProductSelect: (product: Product) => void;
}

export default function Lookbook({ onProductSelect }: LookbookProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === SAMPLE_LOOKBOOK.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? SAMPLE_LOOKBOOK.length - 1 : prev - 1));
  };

  const currentLook = SAMPLE_LOOKBOOK[activeIndex];

  // Get products that are part of this lookbook
  const lookProducts = PRODUCTS.filter((p) => currentLook.products.includes(p.id));

  return (
    <section id="lookbook" className="h-full w-full bg-[#FAF7F0] overflow-hidden flex flex-col justify-center py-2 md:py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col justify-center">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-4 md:mb-6 flex-shrink-0">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] md:text-[11px] font-mono uppercase tracking-[0.3em] text-[#c5a059] block mb-1"
          >
            Sartorial Curations
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl md:text-3xl font-serif text-[#1c1c1c]"
          >
            Seasonal Lookbooks
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '60px' }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="h-[1px] bg-[#c5a059] mx-auto mt-2"
          />
        </div>
 
        {/* Lookbook Display Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center flex-grow overflow-hidden" id="lookbook-display">
          
          {/* Left Side: Text and Look Details */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-4 md:space-y-6 order-2 lg:order-1 h-full overflow-hidden">
            <div className="space-y-2">
              <motion.span
                key={`subtitle-${activeIndex}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[10px] md:text-xs font-mono tracking-widest uppercase text-[#8e8a82]"
              >
                {currentLook.subtitle}
              </motion.span>
 
              <motion.h3
                key={`title-${activeIndex}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="text-2xl md:text-3xl lg:text-4xl font-serif font-light text-[#1c1c1c]"
              >
                {currentLook.title}
              </motion.h3>
 
              <motion.p
                key={`desc-${activeIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-xs md:text-sm text-[#555149] font-sans font-light leading-relaxed"
              >
                {currentLook.description}
              </motion.p>
            </div>
 
            {/* Look Products Quick Add / Links */}
            <div className="space-y-2 pt-1 flex-grow overflow-hidden flex flex-col">
              <h4 className="text-[9px] font-mono uppercase tracking-widest text-[#8e8a82] border-b border-[#e6e2da] pb-1 flex-shrink-0">
                Featured Wardrobe Items
              </h4>
              <div className="space-y-2 overflow-y-auto pr-1 custom-scrollbar flex-grow" id="lookbook-products">
                {lookProducts.map((product, idx) => (
                  <motion.div
                    key={`${currentLook.id}-${product.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center justify-between p-2 md:p-3 bg-white/60 hover:bg-white rounded-lg border border-[#e6e2da]/40 hover:border-[#c5a059]/40 hover:shadow-sm transition-all duration-300 group"
                  >
                    <div className="flex items-center space-x-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-8 h-8 md:w-10 md:h-10 object-cover rounded-md"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="text-xs md:text-sm font-sans font-medium text-[#2c2c2c]">
                          {product.name}
                        </div>
                        <div className="text-[9px] md:text-[10px] font-mono text-[#8e8a82]">
                          {product.subCategory}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-mono font-semibold text-[#1c1c1c]">
                        SEK {product.price.toLocaleString()}
                      </span>
                      <button
                        onClick={() => onProductSelect(product)}
                        className="p-1 md:p-1.5 rounded-full bg-[#1a2436] hover:bg-[#c5a059] text-white transition-colors duration-300 focus:outline-none"
                        title="Quick View Details"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
 
            {/* Slide Navigation Buttons */}
            <div className="flex items-center space-x-4 pt-2 flex-shrink-0" id="lookbook-navigation">
              <button
                onClick={prevSlide}
                className="p-2 md:p-3 border border-[#2c2c2c]/20 hover:border-[#c5a059] rounded-full text-[#2c2c2c] hover:text-[#c5a059] hover:bg-white transition-all duration-300 focus:outline-none"
                aria-label="Previous lookbook"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[10px] md:text-xs font-mono tracking-widest text-[#8e8a82]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(SAMPLE_LOOKBOOK.length).padStart(2, '0')}
              </span>
              <button
                onClick={nextSlide}
                className="p-2 md:p-3 border border-[#2c2c2c]/20 hover:border-[#c5a059] rounded-full text-[#2c2c2c] hover:text-[#c5a059] hover:bg-white transition-all duration-300 focus:outline-none"
                aria-label="Next lookbook"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
 
          {/* Right Side: Immersive Image with Interactive hotspots */}
          <div className="lg:col-span-7 relative order-1 lg:order-2 h-full flex items-center justify-center max-h-[500px]">
            <div className="overflow-hidden aspect-[4/3] lg:aspect-square bg-[#ebd9c5] rounded-2xl relative shadow-xl border-4 border-white h-full max-h-[440px] w-full">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeIndex}
                  src={currentLook.image}
                  alt={currentLook.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7 }}
                  className="w-full h-full object-cover brightness-[0.85]"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>

              {/* Dynamic Overlay Title Tag */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md border border-[#e6e2da] rounded-lg px-4 py-2 shadow-sm text-right">
                <div className="text-[8px] font-mono uppercase tracking-[0.2em] text-[#c5a059] font-bold">
                  AUTUMN/WINTER FLAGSHIP
                </div>
                <div className="text-xs font-serif font-medium text-[#2c2c2c]">
                  Zegna Atelier Milano
                </div>
              </div>

              {/* Decorative bottom bar gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
            </div>

            {/* Creative Offset Border Backing */}
            <div className="absolute top-4 left-4 sm:-left-4 sm:-top-4 w-full h-full border-2 border-[#1a2436]/10 rounded-2xl -z-10 pointer-events-none hidden sm:block" />
          </div>

        </div>
      </div>
    </section>
  );
}
