'use client';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import Image from 'next/image';

export default function Comparison() {
  const withMeFeatures = [
    'React Expert',
    'Precise Website Implementation',
    'TypeScript Proficiency',
    'Clean, Maintainable Code',
    'Responsive Website Development',
    'Performance Optimization',
    'UI Design Proficiency (Figma)',
  ];

  const anotherTalentFeatures = [
    'Basic React Knowledge',
    'Inconsistent Design Translation',
    'Little to No TypeScript Knowledge',
    'Unstructured Code',
    'Inconsistent Responsiveness',
    'Slow and Heavy Websites',
    'No Design Skills',
  ];

  return (
    <section className='w-full bg-[#FDFBF7] text-[#1A1A1A] py-16 px-6 md:px-12 lg:px-24'>
      <div className='max-w-5xl mx-auto flex flex-col items-center'>
        {/* HEADER SECTION */}
        <div className='text-center space-y-2 mb-12'>
          <h2 className='text-2xl md:text-3xl font-black tracking-tight text-gray-900'>
            More Than Just Code
          </h2>
          <p className='text-xs text-gray-400 font-medium'>
            We care about design, performance, and user experience all in one.
          </p>
        </div>

        {/* COMPARISON CARDS GRID */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl items-start'>
          {/* KARTU KIRI: WITH ME (KUNING MAS) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='bg-[#F1B84D] rounded-[2.5rem] p-8 shadow-md flex flex-col items-center text-black relative overflow-hidden'
          >
            <span className='text-xs font-bold tracking-wider uppercase mb-4 opacity-80'>
              With Me
            </span>

            {/* Avatar Lingkaran Mini */}
            <div className='w-16 h-16 rounded-full overflow-hidden bg-[#9E3C62] border-2 border-black/10 mb-6 shadow-sm flex items-center justify-center'>
              <Image
                src='/avatar.png'
                alt='Edwin'
                width={100}
                height={100}
                className='w-full h-full object-cover'
              />
            </div>

            {/* List Fitur Unggul */}
            <ul className='w-full space-y-3.5 text-xs font-semibold px-4'>
              {withMeFeatures.map((feature, idx) => (
                <li key={idx} className='flex items-center gap-3'>
                  <Check className='w-4 h-4 stroke-3 shrink-0' />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* KARTU KANAN: ANOTHER TALENT (PUTIH) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm flex flex-col items-center text-gray-800'
          >
            <span className='text-xs text-gray-400 font-bold tracking-wider uppercase mb-4'>
              Another Talent
            </span>

            {/* Avatar Placeholder Kosong Abu-abu */}
            <div className='w-16 h-16 rounded-full bg-gray-100 border border-gray-200/60 mb-6 flex items-center justify-center shadow-inner text-gray-300 text-xl font-bold'>
              👤
            </div>

            {/* List Fitur Minus */}
            <ul className='w-full space-y-3.5 text-xs font-medium text-gray-500 px-4'>
              {anotherTalentFeatures.map((feature, idx) => (
                <li key={idx} className='flex items-center gap-3'>
                  <X className='w-4 h-4 text-red-400 stroke-[2.5] shrink-0' />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
