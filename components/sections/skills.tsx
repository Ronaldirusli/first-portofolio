'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function Skills() {
  const skills = [
    {
      name: 'HTML',
      desc: 'Crafting semantic, accessible HTML structures.',
      logo: '/HTML.png',
      bgColor: 'bg-[#EAA84E]', // Warna orange/gold hangat sesuai Figma
      textColor: 'text-black',
    },
    {
      name: 'CSS',
      desc: 'Crafting semantic, accessible HTML structures.',
      logo: '/CSS.png',
      bgColor: 'bg-[#F3F6F6]', // Abu-abu terang bersih
      textColor: 'text-gray-800',
      border: 'border border-gray-100',
    },
    {
      name: 'Javascript',
      desc: 'Crafting semantic, accessible HTML structures.',
      logo: '/JS.png',
      bgColor: 'bg-[#EAA84E]', // Gold hangat
      textColor: 'text-black',
    },
    {
      name: 'React',
      desc: 'Crafting semantic, accessible HTML structures.',
      logo: '/React.png',
      bgColor: 'bg-[#F3F6F6]', // Abu-abu terang bersih
      textColor: 'text-gray-800',
      border: 'border border-gray-100',
    },
  ];

  return (
    <section
      id='skill'
      className='w-full bg-[#FDFBF7] text-black py-16 px-6 md:px-12 lg:px-24'
    >
      <div className='max-w-6xl mx-auto flex flex-col items-center'>
        {/* HEADERS */}
        <div className='text-center space-y-2 mb-12'>
          <h2 className='text-2xl md:text-3xl font-black tracking-tight text-gray-900'>
            Code, Design, and Everything in Between
          </h2>
          <p className='text-xs text-gray-400 font-medium'>
            These are the technologies that power my workflow and bring ideas to
            life.
          </p>
        </div>

        {/* 4 OVAL CAPSULE CARDS GRID */}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-5xl'>
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`flex flex-col items-center text-center p-6 rounded-[3.5rem] ${skill.bgColor} ${skill.textColor} ${skill.border || ''} shadow-sm min-h-65 justify-between`}
            >
              {/* Bulatan Putih untuk Wadah Logo */}
              <div className='w-14 h-14 rounded-full bg-white flex items-center justify-center p-3 shadow-sm mt-2'>
                <img
                  src={skill.logo}
                  alt={skill.name}
                  className='w-full h-full object-contain'
                />
              </div>

              {/* Teks Deskripsi Tengah */}
              <div className='space-y-1 mb-4 px-2'>
                <h4 className='text-xs font-bold tracking-wider uppercase'>
                  {skill.name}
                </h4>
                <p className='text-[10px] opacity-70 leading-relaxed font-normal'>
                  {skill.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* SLIDER NAVIGATION BUTTONS (PANAH BAWAH) */}
        <div className='flex gap-3 mt-10'>
          <button className='w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors shadow-sm'>
            <ArrowLeft className='w-3.5 h-3.5' />
          </button>
          <button className='w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors shadow-sm'>
            <ArrowRight className='w-3.5 h-3.5' />
          </button>
        </div>
      </div>
    </section>
  );
}
