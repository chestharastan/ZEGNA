/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { HERITAGE_TIMELINE } from '../data';

export default function Heritage() {
  return (
    <section id="heritage" className="h-full w-full bg-[#fcfbf9] overflow-hidden flex flex-col py-2 md:py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-4 md:mb-6 flex-shrink-0">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] md:text-[11px] font-mono uppercase tracking-[0.3em] text-[#c5a059] block mb-1"
          >
            A Century of Elegance
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl md:text-3xl font-serif text-[#1c1c1c]"
          >
            Our Sartorial History
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '60px' }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="h-[1px] bg-[#c5a059] mx-auto mt-2"
          />
        </div>

        {/* Timeline representation with internal scroll */}
        <div className="flex-grow overflow-y-auto pr-1 pb-12 custom-scrollbar w-full" id="heritage-timeline-scroll">
          <div className="relative max-w-4xl mx-auto" id="heritage-timeline">
          {/* Vertical core spine line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-[#e6e2da] hidden md:block" />

          <div className="space-y-16 md:space-y-24">
            {HERITAGE_TIMELINE.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.year}
                  className={`flex flex-col md:flex-row items-center justify-between ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                  id={`timeline-node-${item.year}`}
                >
                  {/* Empty Side (Desktop alignment block) */}
                  <div className="w-full md:w-[45%] hidden md:block" />

                  {/* Spine Node center badge */}
                  <div className="relative z-10 w-12 h-12 rounded-full bg-[#1a2436] text-[#c5a059] border-4 border-[#FAF7F0] flex items-center justify-center font-mono text-xs font-bold shadow-md my-4 md:my-0">
                    {item.year.slice(2)}
                  </div>

                  {/* Content card */}
                  <motion.div
                    initial={{ opacity: 0, y: 30, x: isEven ? -20 : 20 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.7, type: 'spring' }}
                    className="w-full md:w-[45%] bg-white p-6 sm:p-8 rounded-2xl border border-[#e6e2da]/60 shadow-md hover:border-[#c5a059]/40 transition-colors"
                  >
                    <span className="text-sm font-mono font-bold text-[#c5a059] block mb-1">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-serif text-[#1c1c1c] font-normal">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#555149] font-sans font-light leading-relaxed mt-3">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Vintage Archive quote banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-28 bg-[#1a2436] text-[#fcfbf9] rounded-2xl p-8 sm:p-12 text-center max-w-4xl mx-auto relative overflow-hidden"
          id="heritage-quote-banner"
        >
          {/* Subtle logo vector outline in background */}
          <div className="absolute inset-0 pointer-events-none opacity-5 flex items-center justify-center font-serif text-[12rem] select-none uppercase tracking-widest">
            Z
          </div>

          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#c5a059] uppercase block">
              THE ARTISAN CREDO
            </span>
            <blockquote className="text-lg sm:text-2xl font-serif italic font-light leading-relaxed">
              "We do not construct garment linings to hide bad seams, but to frame the perfect geometry of the tailor's shears."
            </blockquote>
            <cite className="text-xs font-mono tracking-widest uppercase text-[#8e8a82] not-italic block mt-4">
              — Ermenegildo Zegna, founder (1910)
            </cite>
          </div>
        </motion.div>

        </div>
      </div>
    </section>
  );
}
