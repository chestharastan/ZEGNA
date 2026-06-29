/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Lookbook from './components/Lookbook';
import ProductCatalog from './components/ProductCatalog';
import TailoringAtelier from './components/TailoringAtelier';
import Heritage from './components/Heritage';
import CartDrawer from './components/CartDrawer';
import StylistCompanion from './components/StylistCompanion';
import { Product, CartItem, SuitCustomization } from './types';
import { Sparkles, Scissors, Info, MapPin, Clock, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [stylistOpen, setStylistOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedQuickProduct, setSelectedQuickProduct] = useState<Product | null>(null);
  const [activeCatalogTab, setActiveCatalogTab] = useState<'all' | 'mens' | 'womens' | 'accessories'>('all');

  // Switch sections and scroll instantly to top for clean view changes
  const handleSectionChange = (id: string) => {
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Cart operations
  const handleAddToCart = (product: Product, size: string, color: { name: string; hex: string }) => {
    setCartItems((prev) => {
      // Check if item with same size/color exists
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor.name === color.name
      );

      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += 1;
        return copy;
      }

      return [...prev, { product, selectedSize: size, selectedColor: color, quantity: 1 }];
    });
  };

  const handleAddCustomSuitToCart = (customization: SuitCustomization, finalPrice: number) => {
    // Generate pseudo product representing the bespoke suit
    const bespokeProduct: Product = {
      id: `bespoke-${Date.now()}`,
      name: `Bespoke Tailored Suit`,
      category: 'atelier',
      subCategory: 'Heritage Tailoring',
      price: finalPrice,
      description: `Bespoke suit individually hand-cut in our workshop from ${customization.fabric.name}. Hand-embellished with ${customization.buttons.name} and embroidered interior monogram "${customization.monogram}".`,
      details: [
        `Base Fabric: ${customization.fabric.name} (${customization.fabric.material})`,
        `Jacket Cut: ${customization.jacketStyle.name}`,
        `Neckline Stance: ${customization.lapel.name}`,
        `Sartorial Lining: ${customization.lining.name}`,
        `Hardware details: ${customization.buttons.name}`,
        `Silhouette fit: ${customization.fitType.toUpperCase()}`,
        `Sartorial monogram: "${customization.monogram}"`
      ],
      image: customization.fabric.image,
      images: [customization.fabric.image],
      sizes: [customization.fitType.toUpperCase()],
      colors: [{ name: customization.fabric.color, hex: customization.fabric.hex }],
      rating: 5.0
    };

    setCartItems((prev) => [
      ...prev,
      {
        product: bespokeProduct,
        selectedSize: customization.fitType.toUpperCase(),
        selectedColor: { name: customization.fabric.color, hex: customization.fabric.hex },
        quantity: 1,
        customizations: customization
      }
    ]);

    // Open cart drawer so user sees their customized suit added
    setCartOpen(true);
  };

  const handleUpdateCartQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    setCartItems((prev) => {
      const copy = [...prev];
      copy[index].quantity = quantity;
      return copy;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedQuickProduct(product);
    handleSectionChange('collection');
  };

  // Sum total items in cart
  const cartTotalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#fcfbf9] text-[#1c1c1c] selection:bg-[#c5a059] selection:text-white font-sans antialiased">
      {/* Top Main Navigation */}
      <Navbar
        cartCount={cartTotalCount}
        onCartClick={() => setCartOpen(true)}
        onStylistClick={() => setStylistOpen(true)}
        activeSection={activeSection}
        setActiveSection={handleSectionChange}
        activeCatalogTab={activeCatalogTab}
        setActiveCatalogTab={setActiveCatalogTab}
      />

      {/* Main Content Area with elegant fade-in tab transitions */}
      <main className="flex-grow overflow-hidden relative w-full pt-5 md:pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="h-full w-full overflow-hidden"
          >
            {activeSection === 'home' && (
              <Hero
                onSectionChange={handleSectionChange}
                setActiveCatalogTab={setActiveCatalogTab}
              />
            )}
            {activeSection === 'lookbook' && (
              <Lookbook onProductSelect={handleSelectProduct} />
            )}
            {activeSection === 'collection' && (
              <ProductCatalog
                onAddToCart={handleAddToCart}
                selectedQuickProduct={selectedQuickProduct}
                setSelectedQuickProduct={setSelectedQuickProduct}
                activeTab={activeCatalogTab}
                setActiveTab={setActiveCatalogTab}
              />
            )}
            {activeSection === 'atelier' && (
              <TailoringAtelier onAddCustomSuitToCart={handleAddCustomSuitToCart} />
            )}
            {activeSection === 'heritage' && (
              <Heritage />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Interactive Personal Stylist Companion (Drawer) */}
      <StylistCompanion
        isOpen={stylistOpen}
        onClose={() => setStylistOpen(false)}
        onSelectProduct={handleSelectProduct}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
