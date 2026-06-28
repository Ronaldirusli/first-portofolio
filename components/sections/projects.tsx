'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { Button } from '../ui/button';

export default function Projects() {
  const projects = [
    {
      id: 'Portfolio 1',
      tag: 'Web Development',
      image: '/portofolio1.png',
      isBest: true,
    },
    {
      id: 'Portfolio 2',
      tag: 'Web Development',
      image: '/portofolio2.png',
      isBest: true,
    },
    {
      id: 'Portfolio 3',
      tag: 'Web Development',
      image: '/portofolio3.png',
      isBest: true,
    },
  ];

  return (
    <section
      id='projects'
      className='w-full bg-[#FDFBF7] text-black py-16 px-6 md:px-12 lg:px-24'
    >
      <div className='max-w-6xl mx-auto space-y-10'>
        {/* HEADER BARIS ATAS (Judul Kiri, Tombol Kanan) */}
        <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-6'>
          <div className='space-y-1 max-w-xl'>
            <h2 className='text-2xl md:text-3xl font-black tracking-tight text-gray-900'>
              Design to <span className='text-[#9E3C62]'>Code Accuracy</span>
            </h2>
            <p className='text-xs text-gray-400 font-medium leading-relaxed'>
              We translated design mockups into pixel-perfect, responsive
              components, ensuring a smooth user experience across all devices.
            </p>
          </div>

          {/* Tombol See All ala Kapsul Figma */}
          <Button className='bg-white border border-gray-200 hover:bg-gray-50 text-xs font-bold py-1.5 pl-4 pr-1.5 rounded-full flex items-center gap-3 shadow-sm transition-all group shrink-0'>
            See All
            <span className='w-7 h-7 rounded-full bg-black text-white flex items-center justify-center group-hover:rotate-45 transition-transform'>
              <ArrowUpRight className='w-3.5 h-3.5' />
            </span>
          </Button>
        </div>

        {/* 3 COLUMN PORTFOLIO GRID */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className='bg-[#F3F6F6] rounded-[2rem] p-4 flex flex-col justify-between shadow-sm relative border border-gray-200/20 group hover:shadow-md transition-shadow'
            >
              {/* Wadah Gambar Screenshot */}
              <div className='w-full aspect-4/3 rounded-[1.5rem] overflow-hidden bg-gray-200 border border-gray-300/40 relative'>
                <Image
                  src={project.image}
                  alt={project.id}
                  width={100}
                  height={100}
                  className='w-full h-full object-cover relative z-10'
                />
              </div>

              {/* Baris Informasi Bawah Kartu */}
              <div className='flex justify-between items-center mt-4 px-1.5 pb-1'>
                <div className='flex flex-col'>
                  <span className='text-xs font-black text-gray-900 tracking-tight'>
                    {project.id}
                  </span>
                  <span className='text-[10px] text-gray-400 font-medium mt-0.5'>
                    {project.tag}
                  </span>
                </div>

                {/* Tombol Panah Pink Bulat Pojok Kanan */}
                <button className='w-8 h-8 rounded-full bg-[#9E3C62]/10 text-[#9E3C62] hover:bg-[#9E3C62] hover:text-white flex items-center justify-center transition-colors shadow-sm'>
                  <ArrowUpRight className='w-4 h-4' />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
