/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Sparkles, Check, ChevronRight, ChevronLeft, Info } from 'lucide-react';
import {
  TAILORING_FABRICS,
  JACKET_STYLES,
  LAPEL_STYLES,
  LININGS,
  BUTTONS,
} from '../data';
import { SuitCustomization, Product } from '../types';

interface TailoringAtelierProps {
  onAddCustomSuitToCart: (customization: SuitCustomization, finalPrice: number) => void;
}

export default function TailoringAtelier({ onAddCustomSuitToCart }: TailoringAtelierProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [revealLining, setRevealLining] = useState<boolean>(false);
  const [cartSuccess, setCartSuccess] = useState<boolean>(false);

  // Custom suit selections state
  const [fabric, setFabric] = useState(TAILORING_FABRICS[0]);
  const [jacketStyle, setJacketStyle] = useState(JACKET_STYLES[0]);
  const [lapel, setLapel] = useState(LAPEL_STYLES[0]);
  const [lining, setLining] = useState(LININGS[0]);
  const [buttons, setButtons] = useState(BUTTONS[0]);
  const [fitType, setFitType] = useState<'slim' | 'regular' | 'athletic'>('regular');
  const [monogram, setMonogram] = useState<string>('EZ'); // Default Ermenegildo Zegna

  const steps = [
    { label: 'Fabric Selection', desc: 'Choose your base wool fiber' },
    { label: 'Jacket Architecture', desc: 'Single vs Double-breasted stance' },
    { label: 'Lapel Style', desc: 'Sartorial neckline cut' },
    { label: 'Artisan Lining', desc: 'Silk contrast interior weave' },
    { label: 'Horn & Button details', desc: 'Fine accent accessories' },
    { label: 'Fit & Monogram', desc: 'Personalized fit parameters' },
  ];

  // Calculate prices
  const basePrice = fabric.price;
  const jacketPriceUpgrade = jacketStyle.price;
  const liningPriceUpgrade = lining.price;
  const buttonPriceUpgrade = buttons.price;
  const totalPrice = basePrice + jacketPriceUpgrade + liningPriceUpgrade + buttonPriceUpgrade;

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep(prev => prev + 1);
      // Auto-reveal lining during lining step
      if (activeStep === 2) setRevealLining(true);
      else if (activeStep === 3) setRevealLining(false);
    }
  };

  const handlePrev = () => {
    if (activeStep > 0) {
      setActiveStep(prev => prev - 1);
      if (activeStep === 4) setRevealLining(true);
      else setRevealLining(false);
    }
  };

  const handleOrderCustomSuit = () => {
    const suitCustomization: SuitCustomization = {
      fabric,
      jacketStyle,
      lapel,
      lining,
      buttons,
      fitType,
      monogram: monogram.toUpperCase().slice(0, 4)
    };

    onAddCustomSuitToCart(suitCustomization, totalPrice);
    setCartSuccess(true);
    setTimeout(() => {
      setCartSuccess(false);
      setActiveStep(0);
    }, 2000);
  };

  return (
    <section id="atelier" className="h-full w-full bg-[#FAF7F0] overflow-hidden flex flex-col py-2 md:py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-2 md:mb-4 flex-shrink-0">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#c5a059] block mb-0.5"
          >
            Sartorial Bespoke Since 1910
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl font-serif text-[#1c1c1c]"
          >
            Zegna Heritage Atelier
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '40px' }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="h-[1px] bg-[#c5a059] mx-auto mt-1"
          />
        </div>

        {/* Step progress tracker */}
        <div className="hidden md:flex justify-between items-center mb-4 max-w-3xl mx-auto px-4 flex-shrink-0 w-full" id="atelier-steps">
          {steps.map((step, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center relative">
              <button
                onClick={() => {
                  setActiveStep(idx);
                  if (idx === 3) setRevealLining(true);
                  else setRevealLining(false);
                }}
                className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-mono font-bold transition-all relative z-10 ${
                  activeStep === idx
                    ? 'bg-[#1a2436] text-white border-[#1a2436] scale-110 shadow-md'
                    : activeStep > idx
                    ? 'bg-[#3b4d40] text-white border-[#3b4d40]'
                    : 'bg-white text-[#8e8a82] border-[#e6e2da]'
                }`}
              >
                {activeStep > idx ? <Check className="w-4 h-4" /> : idx + 1}
              </button>
              <div className="text-[9px] font-mono uppercase tracking-widest text-center mt-2 font-medium max-w-[90px] absolute top-8">
                {step.label.split(' ')[0]}
              </div>
              {/* Connecting line */}
              {idx < steps.length - 1 && (
                <div
                  className={`absolute h-[1.5px] top-4 left-1/2 right-[-50%] z-0 ${
                    activeStep > idx ? 'bg-[#3b4d40]' : 'bg-[#e6e2da]'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Configuration Interface Grid */}
        <div className="flex-grow overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full mb-4" id="atelier-workspace">
          
          {/* Left Column: Interactive Visual Suit Preview Rendering */}
          <div className="lg:col-span-5 bg-white p-4 rounded-2xl shadow-lg border border-[#e6e2da] flex flex-col items-center justify-between h-full overflow-hidden">
            <div className="w-full flex items-center justify-between mb-4 border-b border-[#e6e2da] pb-3">
              <span className="text-xs font-mono tracking-wider uppercase text-[#8e8a82]">Atelier Interactive Preview</span>
              <button
                id="toggle-lining-btn"
                onClick={() => setRevealLining(prev => !prev)}
                className="px-3 py-1 bg-[#e6e2da]/40 hover:bg-[#e6e2da] rounded text-[10px] font-mono uppercase tracking-wider text-[#1a2436] transition-colors focus:outline-none"
              >
                {revealLining ? 'Hide Interior Lining' : 'Reveal Silk Lining'}
              </button>
            </div>

            {/* Simulated Suit Render SVG / Dynamic HTML Layer */}
            <div className="relative w-full max-w-[280px] aspect-[4/5] flex items-center justify-center py-6" id="suit-vector-renderer">
              
              {/* Suit SVG Outline with dynamic variables */}
              <svg viewBox="0 0 200 240" className="w-full h-full drop-shadow-2xl">
                {/* Back Jacket Base */}
                <path d="M 40,40 L 160,40 L 175,220 L 25,220 Z" fill="#eae8e5" opacity="0.1" />

                {/* Left Sleeve */}
                <path d="M 40,40 L 15,100 L 10,210 L 28,210 L 40,110 Z" fill={fabric.hex} stroke="#000000" strokeWidth="0.5" />
                
                {/* Right Sleeve */}
                <path d="M 160,40 L 185,100 L 190,210 L 172,210 L 160,110 Z" fill={fabric.hex} stroke="#000000" strokeWidth="0.5" />

                {/* Inner Shirt Collar (V-Stripe) */}
                <path d="M 80,40 L 120,40 L 100,85 Z" fill="#ffffff" stroke="#e6e2da" strokeWidth="0.5" />
                {/* Silk Tie */}
                <path d="M 97,42 L 103,42 L 104,78 L 100,88 L 96,78 Z" fill="#8a0f12" />

                {/* Reveal Lining Side Panel */}
                {revealLining && (
                  <path
                    d="M 60,60 L 100,210 L 40,210 Z"
                    fill={lining.hex}
                    stroke="#000000"
                    strokeWidth="0.2"
                    className="animate-pulse"
                  />
                )}

                {/* Left Front Jacket Body flap */}
                <path
                  d="M 40,40 L 100,100 L 100,210 L 32,210 L 40,100 Z"
                  fill={fabric.hex}
                  stroke="#000000"
                  strokeWidth="0.5"
                />

                {/* Right Front Jacket Body flap */}
                <path
                  d="M 160,40 L 100,100 L 100,210 L 168,210 L 160,100 Z"
                  fill={fabric.hex}
                  stroke="#000000"
                  strokeWidth="0.5"
                />

                {/* LAPELS */}
                {lapel.id === 'l1' && (
                  /* Notch Lapel */
                  <>
                    <path d="M 40,40 L 75,75 L 70,80 L 100,110 L 80,110 L 40,40 Z" fill={fabric.hex} stroke="#000000" strokeWidth="0.5" />
                    <path d="M 160,40 L 125,75 L 130,80 L 100,110 L 120,110 L 160,40 Z" fill={fabric.hex} stroke="#000000" strokeWidth="0.5" />
                  </>
                )}

                {lapel.id === 'l2' && (
                  /* Peak Lapel */
                  <>
                    <path d="M 40,40 L 85,65 L 75,75 L 100,110 L 80,110 L 40,40 Z" fill={fabric.hex} stroke="#000000" strokeWidth="0.5" />
                    <path d="M 160,40 L 115,65 L 125,75 L 100,110 L 120,110 L 160,40 Z" fill={fabric.hex} stroke="#000000" strokeWidth="0.5" />
                  </>
                )}

                {lapel.id === 'l3' && (
                  /* Shawl Lapel */
                  <>
                    <path d="M 40,40 Q 65,75 100,110 L 80,110 Z" fill={fabric.hex} stroke="#000000" strokeWidth="0.5" />
                    <path d="M 160,40 Q 135,75 100,110 L 120,110 Z" fill={fabric.hex} stroke="#000000" strokeWidth="0.5" />
                  </>
                )}

                {/* BUTTONS placement based on Single vs Double-breasted */}
                {jacketStyle.id === 'j1' ? (
                  /* Single Breasted buttons */
                  <>
                    <circle cx="100" cy="125" r="3.5" fill="#2c2c2c" stroke="#bd9e7b" strokeWidth="0.5" />
                    <circle cx="100" cy="145" r="3.5" fill="#2c2c2c" stroke="#bd9e7b" strokeWidth="0.5" />
                  </>
                ) : (
                  /* Double Breasted buttons (6-Button grid layout) */
                  <>
                    <circle cx="90" cy="125" r="3" fill="#2c2c2c" stroke="#bd9e7b" strokeWidth="0.5" />
                    <circle cx="110" cy="125" r="3" fill="#2c2c2c" stroke="#bd9e7b" strokeWidth="0.5" />
                    <circle cx="90" cy="142" r="3" fill="#2c2c2c" stroke="#bd9e7b" strokeWidth="0.5" />
                    <circle cx="110" cy="142" r="3" fill="#2c2c2c" stroke="#bd9e7b" strokeWidth="0.5" />
                    <circle cx="90" cy="159" r="3" fill="#2c2c2c" stroke="#bd9e7b" strokeWidth="0.5" />
                    <circle cx="110" cy="159" r="3" fill="#2c2c2c" stroke="#bd9e7b" strokeWidth="0.5" />
                  </>
                )}

                {/* Pockets */}
                <rect x="42" y="145" width="22" height="12" rx="1.5" fill={fabric.hex} stroke="#000000" strokeWidth="0.5" />
                <rect x="136" y="145" width="22" height="12" rx="1.5" fill={fabric.hex} stroke="#000000" strokeWidth="0.5" />
                
                {/* Breast Pocket with Pocket Square */}
                <path d="M 48,92 L 64,90 L 62,100 L 46,102 Z" fill={fabric.hex} stroke="#000000" strokeWidth="0.4" />
                <path d="M 52,90 L 56,80 L 60,90 Z" fill="#8a0f12" />

                {/* Monogram display (only visible if revealed lining) */}
                {revealLining && monogram && (
                  <text
                    x="55"
                    y="180"
                    fill="#ffffff"
                    fontSize="7"
                    fontFamily="monospace"
                    letterSpacing="1"
                    className="font-bold opacity-80"
                  >
                    {monogram.toUpperCase().slice(0, 4)}
                  </text>
                )}
              </svg>

              {/* Monogram detail Zoom Popup */}
              {revealLining && monogram && (
                <div className="absolute top-[45%] left-2 bg-stone-900 border border-stone-800 text-white rounded-lg p-2 flex items-center space-x-2 shadow-lg animate-bounce">
                  <div className="text-[7px] font-mono uppercase text-[#c5a059] tracking-wider leading-none">Monogram:</div>
                  <div className="text-xs font-mono font-bold leading-none tracking-widest">{monogram.toUpperCase().slice(0, 4)}</div>
                </div>
              )}
            </div>

            {/* Config summary details */}
            <div className="w-full space-y-2 mt-4" id="atelier-specification-brief">
              <div className="flex justify-between text-xs font-mono text-[#555149]">
                <span>Selected Fabric:</span>
                <span className="font-bold text-[#1c1c1c]">{fabric.name}</span>
              </div>
              <div className="flex justify-between text-xs font-mono text-[#555149]">
                <span>Style Cut:</span>
                <span className="font-bold text-[#1c1c1c]">{jacketStyle.name}</span>
              </div>
              <div className="flex justify-between text-xs font-mono text-[#555149]">
                <span>Jacket Lining:</span>
                <span className="font-bold text-[#1c1c1c]">{lining.name}</span>
              </div>
              <div className="flex justify-between text-xs font-mono text-[#555149] pt-2 border-t border-[#e6e2da]">
                <span className="text-sm font-bold text-[#1a2436]">Total Custom Cost:</span>
                <span className="text-sm font-bold text-[#c5a059]">SEK {totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Custom Choice Configuration Selection */}
          <div className="lg:col-span-7 bg-[#fcfbf9] border border-[#e6e2da] rounded-2xl p-4 md:p-6 flex flex-col justify-between h-full overflow-hidden">
            
            {/* Step Header */}
            <div className="mb-4 flex-shrink-0">
              <div className="flex items-center space-x-2 text-[#c5a059] text-[10px] md:text-xs font-mono uppercase tracking-widest">
                <span>Atelier Step {activeStep + 1} of 6</span>
                <Sparkles className="w-3 h-3" />
              </div>
              <h3 className="text-lg md:text-xl font-serif text-[#1c1c1c] font-normal mt-0.5">
                {steps[activeStep].label}
              </h3>
              <p className="text-[11px] font-sans text-[#555149] mt-0.5">{steps[activeStep].desc}</p>
            </div>

            {/* Step Selection Content */}
            <div className="flex-1 overflow-y-auto pr-1 pb-2 custom-scrollbar" id="atelier-custom-selector">
              <AnimatePresence mode="wait">
                
                {/* STEP 1: Fabrics */}
                {activeStep === 0 && (
                  <motion.div
                    key="step-fabric"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    {TAILORING_FABRICS.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setFabric(item)}
                        className={`text-left p-4 rounded-xl border-2 transition-all cursor-pointer ${
                          fabric.id === item.id
                            ? 'bg-white border-[#c5a059] shadow-md'
                            : 'bg-white border-[#e6e2da]/60 hover:border-stone-400'
                        }`}
                      >
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="w-5 h-5 rounded-full border shadow-inner" style={{ backgroundColor: item.hex }} />
                          <h4 className="text-sm font-sans font-bold text-[#1c1c1c]">{item.name}</h4>
                        </div>
                        <p className="text-xs text-[#555149] font-light leading-snug line-clamp-2">
                          {item.description}
                        </p>
                        <div className="mt-3 flex items-center justify-between border-t border-[#e6e2da]/40 pt-2 text-[11px] font-mono">
                          <span className="text-[#8e8a82]">{item.material}</span>
                          <span className="font-bold text-[#1c1c1c]">Base: SEK {item.price.toLocaleString()}</span>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}

                {/* STEP 2: Jacket Architecture */}
                {activeStep === 1 && (
                  <motion.div
                    key="step-jacket"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    {JACKET_STYLES.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setJacketStyle(item)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start justify-between cursor-pointer ${
                          jacketStyle.id === item.id
                            ? 'bg-white border-[#c5a059] shadow-md'
                            : 'bg-white border-[#e6e2da]/60 hover:border-stone-400'
                        }`}
                      >
                        <div className="max-w-md">
                          <h4 className="text-sm font-sans font-bold text-[#1c1c1c]">{item.name}</h4>
                          <p className="text-xs text-[#555149] font-light mt-1 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                        <div className="text-xs font-mono font-bold text-[#1c1c1c]">
                          {item.price === 0 ? 'No Charge' : `+ SEK ${item.price}`}
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}

                {/* STEP 3: Lapel Styles */}
                {activeStep === 2 && (
                  <motion.div
                    key="step-lapel"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    {LAPEL_STYLES.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setLapel(item)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start justify-between cursor-pointer ${
                          lapel.id === item.id
                            ? 'bg-white border-[#c5a059] shadow-md'
                            : 'bg-white border-[#e6e2da]/60 hover:border-stone-400'
                        }`}
                      >
                        <div>
                          <h4 className="text-sm font-sans font-bold text-[#1c1c1c]">{item.name}</h4>
                          <p className="text-xs text-[#555149] font-light mt-1 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                        <div className="text-xs font-mono text-[#8e8a82]">Standard Upgrade</div>
                      </button>
                    ))}
                  </motion.div>
                )}

                {/* STEP 4: Linings */}
                {activeStep === 3 && (
                  <motion.div
                    key="step-lining"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    {LININGS.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setLining(item)}
                        className={`text-left p-4 rounded-xl border-2 transition-all cursor-pointer ${
                          lining.id === item.id
                            ? 'bg-white border-[#c5a059] shadow-md'
                            : 'bg-white border-[#e6e2da]/60 hover:border-stone-400'
                        }`}
                      >
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="w-6 h-6 rounded-full border shadow-inner" style={{ backgroundColor: item.hex }} />
                          <h4 className="text-sm font-sans font-bold text-[#1c1c1c]">{item.name}</h4>
                        </div>
                        <div className="flex justify-between items-center mt-3 text-xs font-mono">
                          <span className="text-[#8e8a82]">Pure Bemberg Weave</span>
                          <span className="font-bold text-[#1c1c1c]">
                            {item.price === 0 ? 'Included' : `+ SEK ${item.price}`}
                          </span>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}

                {/* STEP 5: Buttons */}
                {activeStep === 4 && (
                  <motion.div
                    key="step-buttons"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    {BUTTONS.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setButtons(item)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start justify-between cursor-pointer ${
                          buttons.id === item.id
                            ? 'bg-white border-[#c5a059] shadow-md'
                            : 'bg-white border-[#e6e2da]/60 hover:border-stone-400'
                        }`}
                      >
                        <div>
                          <h4 className="text-sm font-sans font-bold text-[#1c1c1c]">{item.name}</h4>
                          <p className="text-xs text-[#555149] font-light mt-0.5">Custom handmade tailoring button</p>
                        </div>
                        <div className="text-xs font-mono font-bold text-[#1c1c1c]">
                          {item.price === 0 ? 'No Charge' : `+ SEK ${item.price}`}
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}

                {/* STEP 6: Fit Type & Monogram */}
                {activeStep === 5 && (
                  <motion.div
                    key="step-monogram"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    {/* Fit Type Selection */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-widest text-[#8e8a82]">Atelier Fit Cut:</label>
                      <div className="grid grid-cols-3 gap-3">
                        {['slim', 'regular', 'athletic'].map((fit) => (
                          <button
                            key={fit}
                            onClick={() => setFitType(fit as any)}
                            className={`py-3 rounded-lg border-2 text-xs font-sans tracking-widest uppercase font-bold transition-all ${
                              fitType === fit
                                ? 'bg-[#1a2436] text-white border-[#1a2436]'
                                : 'bg-white border-[#e6e2da] text-[#555149]'
                            }`}
                          >
                            {fit}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Monogram Text Input */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-widest text-[#8e8a82]">Custom Pocket Monogram (Max 4 chars):</label>
                      <div className="flex space-x-3 items-center">
                        <input
                          type="text"
                          maxLength={4}
                          value={monogram}
                          onChange={(e) => setMonogram(e.target.value)}
                          className="px-4 py-3 bg-white border-2 border-[#e6e2da] rounded-lg text-sm font-mono tracking-widest uppercase focus:border-[#c5a059] focus:outline-none w-28 text-center text-[#1c1c1c] font-bold"
                          placeholder="JGS"
                        />
                        <span className="text-xs text-[#555149] font-light leading-snug">
                          Your initials will be meticulously hand-embroidered in white silk on the lining interior.
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* Stepper controls */}
            <div className="flex items-center justify-between border-t border-[#e6e2da] pt-6 mt-8" id="atelier-footer-ctas">
              <button
                onClick={handlePrev}
                disabled={activeStep === 0}
                className={`px-4 py-3 border border-stone-300 hover:border-stone-500 rounded-lg text-xs font-sans tracking-widest uppercase flex items-center space-x-2 transition-all ${
                  activeStep === 0 ? 'opacity-30 cursor-not-allowed' : 'text-[#1c1c1c]'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              {activeStep < steps.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="px-6 py-3 bg-[#1a2436] hover:bg-[#c5a059] text-white rounded-lg text-xs font-sans tracking-widest uppercase font-bold flex items-center space-x-2 transition-colors duration-300"
                >
                  <span>Continue</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  id="add-bespoke-to-cart-btn"
                  onClick={handleOrderCustomSuit}
                  className={`px-8 py-4 rounded-lg text-xs font-sans tracking-[0.15em] uppercase font-bold flex items-center space-x-2 transition-colors duration-300 ${
                    cartSuccess
                      ? 'bg-[#3b4d40] text-white'
                      : 'bg-[#c5a059] hover:bg-[#1a2436] text-white shadow-lg'
                  }`}
                >
                  <Scissors className="w-4 h-4" />
                  <span>{cartSuccess ? 'Added Custom Suit' : 'Order Bespoke Suit'}</span>
                </button>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
