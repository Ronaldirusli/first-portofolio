'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      num: '01',
      q: 'What technologies do you work with?',
      a: 'I mainly work with HTML, CSS, JavaScript, and frameworks like React, Next.js, and Vue. I also have experience using Tailwind CSS, TypeScript, and working with APIs.',
    },
    {
      num: '02',
      q: 'Do you work on freelance or remote projects?',
      a: 'Yes, I am completely open to contract-based remote work or standalone freelance roles with structured timelines.',
    },
    {
      num: '03',
      q: 'Can you convert Figma or Sketch designs into code?',
      a: 'Absolutely. Bridging the design-to-code gap perfectly with strict adherence to design spacing and details is my core specialization.',
    },
    {
      num: '04',
      q: 'Do you collaborate with backend developers or teams?',
      a: 'Yes, I regularly collaborate using Git Git-flows, integrate RESTful APIs, and sync up closely with production teams.',
    },
    {
      num: '05',
      q: 'Are you available for full-time roles?',
      a: 'Yes, I am active on the job market for permanent remote full-stack/frontend engineering postings.',
    },
  ];

  return (
    <section
      id='faq'
      className='w-full bg-[#FDFBF7] text-[#1A1A1A] py-16 px-6 md:px-12 lg:px-24'
    >
      <div className='max-w-4xl mx-auto'>
        {/* HEADER */}
        <div className='text-center space-y-2 mb-12'>
          <h2 className='text-2xl md:text-3xl font-black tracking-tight text-gray-900'>
            Let&apos;s Clear Things Up
          </h2>
          <p className='text-xs text-gray-400 font-medium'>
            I&apos;ve answered a few questions that usually come up when working
            with a frontend developer like me.
          </p>
        </div>

        {/* ACCORDION LIST */}
        <div className='divide-y divide-gray-200/60 border-y border-gray-200/60'>
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className='py-4 font-sans'>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className='w-full flex items-center justify-between gap-4 text-left py-2 focus:outline-none'
                >
                  <div className='flex items-center gap-6'>
                    <span className='text-xs font-bold text-gray-400 font-mono'>
                      {faq.num}
                    </span>
                    <h3 className='text-xs md:text-sm font-black tracking-tight text-gray-800'>
                      {faq.q}
                    </h3>
                  </div>

                  {/* Tombol Plus/Minus Berwarna Pink Lingkaran */}
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-gray-100 text-gray-600' : 'bg-[#9E3C62] text-white'}`}
                  >
                    {isOpen ? (
                      <Minus className='w-3 h-3' />
                    ) : (
                      <Plus className='w-3 h-3' />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className='overflow-hidden pl-12 pr-8'
                    >
                      <p className='text-[11px] text-gray-500 leading-relaxed font-normal pt-1 pb-3 max-w-2xl'>
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
