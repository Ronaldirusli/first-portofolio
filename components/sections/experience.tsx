'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Experience() {
  const experiences = [
    {
      year: '2025 - Present',
      role: 'Frontend Developer',
      company: 'Airbnb',
      logo: '/airbnb.png',
      desc: 'Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability.',
    },
    {
      year: '2024 - 2025',
      role: 'Frontend Developer',
      company: 'Airtasker',
      logo: '/airtasker.png',
      desc: 'Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability.',
    },
    {
      year: '2023 - 2024',
      role: 'Frontend Developer',
      company: 'Slack',
      logo: '/slack.png',
      desc: 'Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability.',
    },
  ];

  return (
    <section className='w-full bg-[#141414] text-white py-20 px-6 md:px-12 lg:px-24'>
      <div className='max-w-6xl mx-auto space-y-16'>
        {/* HEADER SECTION (2 Kolom Kiri & Kanan ala Figma) */}
        <div className='flex flex-col md:flex-row justify-between items-start gap-6 border-b border-white/10 pb-10'>
          <h2 className='text-2xl md:text-4xl font-black tracking-tight max-w-sm leading-tight'>
            Experiences That <br />
            <span className='text-[#EAA84E]'>Shaped Me!</span>
          </h2>
          <p className='text-xs text-white/50 max-w-sm leading-relaxed font-normal pt-2'>
            From startups to side projects, every step has been a chance to
            learn, build, and level up.
          </p>
        </div>

        {/* LIST PENGALAMAN KERJA */}
        <div className='space-y-6'>
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className='grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-6 md:p-8 rounded-[2rem] bg-white/2 border border-white/5 hover:border-white/10 hover:bg-white/4 transition-all group'
            >
              {/* TAHUN & KANAN ROLE (Cols: 3) */}
              <div className='md:col-span-3 space-y-1'>
                <span className='text-[10px] text-white/40 font-mono font-medium block'>
                  {exp.year}
                </span>
                <h4 className='text-sm font-black tracking-tight group-hover:text-[#EAA84E] transition-colors'>
                  {exp.role}
                </h4>
              </div>

              {/* LOGO PERUSAHAAN (Cols: 3) */}
              <div className='md:col-span-3 flex items-center'>
                <div className='h-7 w-24 relative opacity-60 group-hover:opacity-100 transition-opacity flex items-center justify-start'>
                  <Image
                    src={exp.logo}
                    alt={exp.company}
                    width={100}
                    height={100}
                    className='h-full object-contain filter brightness-100 contrast-120'
                  />
                  <span className='text-xs font-bold font-sans ml-1 tracking-wider text-white/80 group-hover:text-white block md:hidden'>
                    {exp.company}
                  </span>
                </div>
              </div>

              {/* DESKRIPSI PEKERJAAN (Cols: 6) */}
              <div className='md:col-span-6'>
                <p className='text-[11px] text-white/60 leading-relaxed font-normal'>
                  {exp.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
