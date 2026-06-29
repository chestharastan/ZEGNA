/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Eye, Check, ShoppingBag, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { PRODUCTS } from '../data';
import { Product } from '../types';

interface ProductCatalogProps {
  onAddToCart: (product: Product, size: string, color: { name: string; hex: string }) => void;
  selectedQuickProduct: Product | null;
  setSelectedQuickProduct: (product: Product | null) => void;
  activeTab: 'all' | 'mens' | 'womens' | 'accessories';
  setActiveTab: (tab: 'all' | 'mens' | 'womens' | 'accessories') => void;
}

export default function ProductCatalog({
  onAddToCart,
  selectedQuickProduct,
  setSelectedQuickProduct,
  activeTab,
  setActiveTab,
}: ProductCatalogProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Quick view detailed options state
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(0);
  const [cartSuccess, setCartSuccess] = useState<boolean>(false);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  // Filter products
  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeTab === 'all') return true;
    return product.category === activeTab;
  });

  const handleOpenQuickView = (product: Product) => {
    setSelectedQuickProduct(product);
    setSelectedSize(product.sizes[0] || 'One Size');
    setSelectedColorIndex(0);
    setActiveImageIndex(0);
    setCartSuccess(false);
  };

  const handleAddToCartClick = (product: Product) => {
    const selectedColor = product.colors[selectedColorIndex] || { name: 'Default', hex: '#000000' };
    onAddToCart(product, selectedSize, selectedColor);
    setCartSuccess(true);
    setTimeout(() => {
      setCartSuccess(false);
    }, 1500);
  };

  return (
    <section id="collection" className="h-full w-full bg-[#fcfbf9] overflow-hidden flex flex-col py-2 md:py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col overflow-hidden">
        
        {/* Section Heading & Luxury Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 flex-shrink-0 border-b border-[#e6e2da]/40 pb-4" id="catalog-header">
          <div>
            <span className="text-[9px] md:text-[10px] font-mono uppercase tracking-[0.35em] text-[#c5a059] block mb-1">
              THE SARTORIAL SELECTION
            </span>
            <h2 className="text-xl md:text-2xl font-serif text-[#1c1c1c] tracking-wide">
              Curated Garments
            </h2>
          </div>

          {/* Category Tabs - Underlined & Minimalist */}
          <div className="flex space-x-6 sm:space-x-8 mt-4 md:mt-0 overflow-x-auto scrollbar-none py-1" id="catalog-category-tabs">
            {(['all', 'mens', 'womens', 'accessories'] as const).map((tab) => (
              <button
                key={tab}
                id={`catalog-tab-${tab}`}
                onClick={() => setActiveTab(tab)}
                className="relative py-1 text-[10px] sm:text-[11px] font-sans font-medium tracking-[0.25em] uppercase transition-colors duration-300 focus:outline-none cursor-pointer whitespace-nowrap text-[#2c2c2c] hover:text-[#c5a059]"
              >
                {tab === 'all'
                  ? 'All Goods'
                  : tab === 'mens'
                  ? 'Menswear'
                  : tab === 'womens'
                  ? 'Womenswear'
                  : 'Accessories'}
                
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeCatalogUnderline"
                    className="absolute bottom-0 left-0 w-full h-[1.2px] bg-[#c5a059]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Product Bento / Card Grid */}
        <motion.div
          id="product-grid"
          layout
          className="flex-grow overflow-y-auto pr-1 custom-scrollbar grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 pb-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const hasSecondaryImage = product.images && product.images.length > 1;
              const isHovered = hoveredCard === product.id;

              return (
                <motion.div
                  key={product.id}
                  layout
                  id={`product-card-${product.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="group relative flex flex-col justify-between bg-transparent transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setHoveredCard(product.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => handleOpenQuickView(product)}
                >
                  {/* Product Image Panel */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#f7f5f0] mb-3.5">
                    {/* Primary Image */}
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover select-none transition-all duration-[1000ms] ease-[cubic-bezier(0.25,1,0.5,1)]"
                      style={{
                        opacity: hasSecondaryImage && isHovered ? 0 : 1,
                        scale: isHovered ? 1.02 : 1,
                      }}
                      referrerPolicy="no-referrer"
                    />

                    {/* Secondary Image for smooth Hover swap */}
                    {hasSecondaryImage && (
                      <motion.img
                        src={product.images[1]}
                        alt={`${product.name} Alternate`}
                        className="absolute inset-0 w-full h-full object-cover select-none transition-all duration-[1000ms] ease-[cubic-bezier(0.25,1,0.5,1)]"
                        style={{
                          opacity: isHovered ? 1 : 0,
                          scale: isHovered ? 1.02 : 1,
                        }}
                        referrerPolicy="no-referrer"
                      />
                    )}

                    {/* Badges */}
                    <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
                      {product.isNew && (
                        <span className="bg-[#1a2436] text-[#fcfbf9] text-[7.5px] font-mono tracking-[0.2em] uppercase px-2 py-0.5">
                          NEW
                        </span>
                      )}
                      {product.isFeatured && (
                        <span className="bg-[#c5a059]/90 text-[#fcfbf9] text-[7.5px] font-mono tracking-[0.2em] uppercase px-2 py-0.5">
                          EXCLUSIVE
                        </span>
                      )}
                    </div>

                    {/* Minimalist interactive label on hover */}
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/15 transition-colors duration-500" />
                    
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="bg-[#fcfbf9] text-[#1c1c1c] text-[9px] font-sans font-medium tracking-[0.2em] uppercase px-4 py-2 shadow-sm border border-[#e6e2da] flex items-center space-x-1.5 whitespace-nowrap">
                        <span>QUICK VIEW</span>
                        <ChevronRight className="w-3 h-3 text-[#c5a059]" />
                      </span>
                    </div>
                  </div>

                  {/* Info Panel */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      {/* Subcategory & Star */}
                      <div className="flex items-center justify-between text-[8px] font-mono text-[#8e8a82] uppercase tracking-[0.2em] mb-1">
                        <span>{product.subCategory}</span>
                        <div className="flex items-center space-x-0.5 opacity-80">
                          <span className="text-[#c5a059] font-serif">★</span>
                          <span>{product.rating}</span>
                        </div>
                      </div>

                      {/* Product Name */}
                      <h3 className="text-[13px] font-serif text-[#1c1c1c] font-normal leading-tight tracking-wide group-hover:text-[#c5a059] transition-colors duration-300">
                        {product.name}
                      </h3>
                    </div>

                    {/* Price and Details link */}
                    <div className="flex items-end justify-between mt-2 pt-2 border-t border-[#e6e2da]/20">
                      <div className="flex flex-col">
                        {product.originalPrice && (
                          <span className="text-[10px] font-mono text-[#8e8a82] line-through">
                            SEK {product.originalPrice.toLocaleString()}
                          </span>
                        )}
                        <span className="text-[11px] sm:text-xs font-mono font-medium text-[#1c1c1c]">
                          SEK {product.price.toLocaleString()}
                        </span>
                      </div>

                      <span className="text-[9px] font-sans font-medium tracking-[0.2em] uppercase text-[#c5a059] group-hover:text-[#1c1c1c] transition-colors duration-300 flex items-center space-x-0.5">
                        <span>DISCOVER</span>
                        <ChevronRight className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Detailed Quick View Modal / Overlay */}
        <AnimatePresence>
          {selectedQuickProduct && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedQuickProduct(null)}
                className="fixed inset-0 bg-black z-50 cursor-pointer"
              />

              {/* Modal Card */}
              <motion.div
                id="quickview-modal"
                initial={{ opacity: 0, scale: 0.98, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 10 }}
                transition={{ type: 'spring', duration: 0.5, bounce: 0.05 }}
                className="fixed inset-x-4 bottom-4 top-16 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 w-full max-w-4xl sm:h-auto max-h-[85vh] bg-[#fcfbf9] rounded-none z-50 overflow-y-auto shadow-2xl flex flex-col md:grid md:grid-cols-12 border border-[#e6e2da]"
              >
                {/* Close Button */}
                <button
                  id="close-quickview-btn"
                  onClick={() => setSelectedQuickProduct(null)}
                  className="absolute top-4 right-4 p-2 text-[#1c1c1c] hover:text-[#c5a059] transition-colors z-50 focus:outline-none"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5 stroke-[1.2]" />
                </button>

                {/* Left Side: Product Gallery */}
                <div className="md:col-span-6 p-6 flex flex-col space-y-4 bg-[#fbf9f5]">
                  <div className="aspect-[3/4] overflow-hidden bg-stone-100 border border-[#e6e2da]/40 relative">
                    <img
                      src={selectedQuickProduct.images[activeImageIndex] || selectedQuickProduct.image}
                      alt={selectedQuickProduct.name}
                      className="w-full h-full object-cover transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Gallery Sub Thumbnails */}
                  {selectedQuickProduct.images.length > 1 && (
                    <div className="flex space-x-2 justify-center" id="quickview-gallery-thumbs">
                      {selectedQuickProduct.images.map((imgUrl, thumbIdx) => (
                        <button
                          key={thumbIdx}
                          onClick={() => setActiveImageIndex(thumbIdx)}
                          className={`w-12 h-16 overflow-hidden border transition-all ${
                            activeImageIndex === thumbIdx ? 'border-[#c5a059] opacity-100' : 'border-transparent opacity-50 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt="thumbnail"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Side: Product Customization & Details */}
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#c5a059]">
                      {selectedQuickProduct.subCategory}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif text-[#1c1c1c] font-normal mt-1 leading-tight">
                      {selectedQuickProduct.name}
                    </h3>

                    {/* Price and Rating Row */}
                    <div className="flex items-center justify-between mt-3 pb-3 border-b border-[#e6e2da]">
                      <div className="flex items-baseline space-x-2">
                        <span className="text-base font-mono font-bold text-[#1c1c1c]">
                          SEK {selectedQuickProduct.price.toLocaleString()}
                        </span>
                        {selectedQuickProduct.originalPrice && (
                          <span className="text-xs font-mono text-[#8e8a82] line-through">
                            SEK {selectedQuickProduct.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-1 text-[10px] font-mono text-[#555149]">
                        <span className="text-[#c5a059]">★</span>
                        <span className="font-semibold text-[#1c1c1c]">{selectedQuickProduct.rating}</span>
                        <span className="text-[#8e8a82]">/ 5</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#555149] font-light leading-relaxed mt-4">
                      {selectedQuickProduct.description}
                    </p>

                    {/* Color selection */}
                    <div className="mt-5 space-y-2">
                      <span className="text-[10px] font-mono tracking-widest uppercase text-[#8e8a82] block">
                        COLOR: <span className="text-[#1c1c1c] font-medium">{selectedQuickProduct.colors[selectedColorIndex]?.name}</span>
                      </span>
                      <div className="flex space-x-2.5">
                        {selectedQuickProduct.colors.map((color, idx) => (
                          <button
                            key={color.name}
                            onClick={() => setSelectedColorIndex(idx)}
                            className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                              selectedColorIndex === idx ? 'ring-1 ring-offset-2 ring-[#c5a059] scale-105' : 'border-[#e6e2da]'
                            }`}
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                          >
                            {selectedColorIndex === idx && (
                              <Check className="w-3 h-3 text-white drop-shadow-sm" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Size selection */}
                    {selectedQuickProduct.sizes.length > 0 && (
                      <div className="mt-5 space-y-2">
                        <span className="text-[10px] font-mono tracking-widest uppercase text-[#8e8a82] block">
                          SIZE: <span className="text-[#1c1c1c] font-medium">{selectedSize}</span>
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedQuickProduct.sizes.map((size) => (
                            <button
                              key={size}
                              onClick={() => setSelectedSize(size)}
                              className={`px-3 py-1.5 border text-[10px] font-mono uppercase transition-all focus:outline-none ${
                                selectedSize === size
                                  ? 'bg-[#1a2436] text-[#fcfbf9] border-[#1a2436]'
                                  : 'border-[#e6e2da] text-[#555149] hover:border-[#1a2436]'
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Product Details points */}
                    <div className="mt-5 space-y-1.5">
                      <span className="text-[10px] font-mono tracking-widest uppercase text-[#8e8a82] block mb-1">
                        CRAFTSMANSHIP NOTES:
                      </span>
                      <ul className="text-[10px] text-[#555149] list-disc list-inside space-y-0.5 font-sans font-light">
                        {selectedQuickProduct.details.map((detail, dIdx) => (
                          <li key={dIdx} className="leading-relaxed">{detail}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Add To Cart Controls */}
                  <div className="pt-4 border-t border-[#e6e2da] mt-6">
                    <button
                      id="modal-add-to-cart-btn"
                      onClick={() => handleAddToCartClick(selectedQuickProduct)}
                      className={`w-full py-3 text-xs font-sans tracking-[0.25em] uppercase font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${
                        cartSuccess
                          ? 'bg-[#3b4d40] text-white'
                          : 'bg-[#1a2436] hover:bg-[#c5a059] text-white shadow-md'
                      }`}
                    >
                      {cartSuccess ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added to Wardrobe</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Add to Wardrobe</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
