'use client';

import { motion } from 'framer-motion';
import { Layers, ShieldCheck, MonitorSmartphone } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Layers className='w-5 h-5 text-gray-600' />,
      title: 'COMPONENT-BASED DEVELOPMENT',
      desc: 'Reusable, scalable code built with modern frameworks like React or Vue.',
    },
    {
      icon: <ShieldCheck className='w-5 h-5 text-gray-600' />,
      title: 'PIXEL-PERFECT UI IMPLEMENTATION',
      desc: 'Translating design into high-fidelity user interfaces with attention to detail.',
    },
    {
      icon: <MonitorSmartphone className='w-5 h-5 text-gray-600' />,
      title: 'RESPONSIVE & ACCESSIBLE DESIGN',
      desc: 'Optimized layouts that work seamlessly across all screen sizes and devices.',
    },
  ];

  return (
    <section className='w-full bg-white text-black py-20 px-6 md:px-12 lg:px-24'>
      <div className='max-w-6xl mx-auto space-y-20'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className='text-center max-w-3xl mx-auto'
        >
          <h2 className='text-xl md:text-3xl font-medium leading-relaxed tracking-tight text-gray-800'>
            As frontend developers, we bring designs to life with{' '}
            <span className='text-[#9E3C62] font-semibold underline decoration-wavy decoration-[#F1B84D]'>
              clean, responsive code
            </span>{' '}
            that blends creativity 🎨 with usability 🌟.
          </h2>
        </motion.div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-12 pt-8'>
          {services.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className='flex flex-col items-start space-y-4 p-2 rounded-2xl transition-all'
            >
              <div className='w-10 h-10 rounded-full bg-gray-100 border border-gray-200/60 flex items-center justify-center shadow-sm'>
                {item.icon}
              </div>

              <h3 className='text-xs font-black tracking-wider text-gray-900 uppercase'>
                {item.title}
              </h3>
              <p className='text-xs text-gray-500 leading-relaxed font-normal'>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
