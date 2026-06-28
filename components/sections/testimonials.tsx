'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import Image from 'next/image';

export default function Testimonials() {
  return (
    <section className='w-full bg-[#FDFBF7] text-[#1A1A1A] py-16 px-6 md:px-12 lg:px-24'>
      <div className='max-w-4xl mx-auto flex flex-col items-center'>
        {/* HEADER */}
        <div className='text-center space-y-2 mb-10'>
          <h2 className='text-2xl md:text-3xl font-black tracking-tight text-gray-900'>
            What They Say About Working With Me
          </h2>
          <p className='text-xs text-gray-400 font-medium'>
            Real words from clients, teammates, and mentors I&apos;ve
            collaborated with on various projects.
          </p>
        </div>

        {/* LAYOUT KARTU TUMPUK (STACKED CARD EFFECT) */}
        <div className='relative w-full max-w-3xl mb-8'>
          {/* Lapisan Bayangan Belakang 2 */}
          <div className='absolute inset-x-6 -bottom-4 h-full bg-[#9E3C62]/20 rounded-[2rem] scale-95 z-0' />
          {/* Lapisan Bayangan Belakang 1 */}
          <div className='absolute inset-x-3 -bottom-2 h-full bg-[#9E3C62]/40 rounded-[2rem] scale-98 z-10' />

          {/* Kartu Utama */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='relative z-20 bg-[#9E3C62] text-white rounded-[2rem] p-8 md:p-12 text-center flex flex-col items-center space-y-6 shadow-xl'
          >
            {/* Rating Bintang */}
            <div className='flex gap-1 text-[#EAA84E]'>
              {[...Array(5)].map((_, i) => (
                <Star key={i} className='w-4 h-4 fill-current' />
              ))}
            </div>

            {/* Isi Teks Testimoni */}
            <p className='text-xs md:text-sm font-medium leading-relaxed max-w-2xl opacity-90 italic'>
              &lsquo;Working with Edwin Anderson was a smooth experience from
              start to finish. He translated our design into clean, responsive
              code and even suggested improvements we hadn&apos;t thought of.
              Highly recommended!&rsquo;
            </p>

            {/* Detail Klien */}
            <div className='flex flex-col items-center space-y-2 pt-2'>
              <div className='w-12 h-12 rounded-full overflow-hidden bg-gray-200 border-2 border-white/20'>
                <Image
                  src='/sarahtan.png'
                  alt='Sarah Tan'
                  className='w-full h-full object-cover'
                  width={100}
                  height={100}
                />
              </div>
              <div>
                <h4 className='text-xs font-bold tracking-wide'>Sarah Tan</h4>
                <p className='text-[10px] text-white/60 mt-0.5'>
                  Product Manager at Finovate
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* NAVIGASI PANAH */}
        <div className='flex gap-3'>
          <button className='w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 shadow-sm'>
            <ArrowLeft className='w-3.5 h-3.5' />
          </button>
          <button className='w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 shadow-sm'>
            <ArrowRight className='w-3.5 h-3.5' />
          </button>
        </div>
      </div>
    </section>
  );
}
