'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

export default function Hero() {
  const navItems = ['Home', 'About', 'Skill', 'Projects', 'FAQ', 'Contact'];
  const stats = [
    { value: '2+', label: 'Years Experience' },
    { value: '99%', label: 'Client Satisfication' },
    { value: '3', label: 'Project Deliveries' },
    { value: '50+', label: 'GitHub Repositories' },
  ] as const;

  return (
    <section className='relative w-full min-h-screen bg-[#9e3c62] text-white pt-6 pb-12 px-6 md:px-12 lg:px-24 flex flex-col justify-between overflow-hidden rounded-b-2.5rem'>
      <header className='w-full flex justify-center z-30'>
        <nav className='bg-pink-900 backdrop-blur-md border border-white/10 px-6 py-2 rounded-full flex gap-6 text-xs font-medium tracking-wide'>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className='opacity-80 hover:opacity-100 transition-opacity'
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      <div className='w-full max-w-7xl mx-auto flex-1 relative flex flex-col items-center justify-center min-h-[70vh]'>
        <div className='absolute top-4 inset-x-0 flex items-center justify-center text-center select-none z-20 pointer-events-none'>
          <div className='inline-flex items-center gap-1.5 bg-black/25 border border-white/10 px-4 py-1.5 rounded-full text-[-11px] font-semibold tracking-wider text-white mb-3 pointer-events-auto'>
            <span className='w-2 h-2 rounded-full bg-red-800 animate-pulse'></span>
            Available for Hire
          </div>
        </div>
        <div className='relative w-fit max-auto px-4'>
          <span
            className='text-5xl md:text-6xl font-serif italic text-white absolute -rotate-12 top-6 left-4 md:left-6 md:top-0 z-30 tracking-wide filter drop-shadow-md whitespace-nowrap'
            style={{
              fontFamily:
                "'Brush Script MT', 'Dancing Script', 'Georgia', cursive",
            }}
          >
            Junior
          </span>
          <h1 className='text-[13vw] lg:text-[7.8rem] font-black tracking-tighter leading-[0.85] text-[#f1b84d] opacity-100 uppercase font-sans'>
            FRONTEND <br />
            DEVELOPER
          </h1>
        </div>

        <div className='absolute bottom-0 z-10 w-70 h-90 md:w-95 md:h-120 flex justify-center items-end pointer-events-none'>
          <Image
            src='/avatar.png'
            alt='Edwin Anderson'
            className='w-full h-full object-contain filter drop-shadow-[0_20px_20px_rgba(0,0,0,0.3)]'
            width={100}
            height={100}
          />
        </div>

        <div className='w-full h-full absolute inset-0 z-20 flex flex-col lg:flex-row justify-between items-center py-6 lg:py-12 pointer-events-none'>
          <div className='flex flex-col justify-between items-start w-full lg:w-auto pointer-events-auto'>
            <div className='bg-[#B76080] backdrop-blur-md border border-white/10 rounded-full p-1.5 flex flex-col gap-3 items-center shadow-xl'>
              {['JS', 'CSS', 'HTML', 'React'].map((tech) => (
                <div
                  key={tech}
                  className='relative w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xs font-bold hover:bg-[#F1B84D] hover:text-black transition-all cursor-pointer'
                >
                  <Image
                    src={`/${tech}.png`}
                    alt={tech}
                    className='object-contain'
                    width={100}
                    height={100}
                  />
                </div>
              ))}
            </div>

            <div className='space-y-4 max-w-xs mt-8 lg:mt-0 bg-black/10 lg:bg-transparent p-3 lg:p-0 rounded-xl backdrop-blur-sm lg:backdrop-blur-none'>
              <div className='w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xs'>
                🎙️
              </div>
              <h3 className='text-sm font-bold tracking-wide'>
                Hi, I&apos;m <span className='text-white'>Edwin Anderson</span>
              </h3>
              <p className='text-xs text-white/70 leading-relaxed'>
                A frontend developer passionate about creating seamless digital
                experience that are fast, responsive, and user-friendly.
              </p>
            </div>
          </div>

          <div className='lg:col-span-3 flex flex-col items-start lg:items-end space-y-6 lg:text-right h-full justify-between pt-10'>
            <div className='space-y-4 items-start text-left my-6 lg:my-0'>
              {stats.map((item, idx) => (
                <div key={idx} className='flex flex-col'>
                  <span className='text-3xl font-black text-white leading-none tracking-tight'>
                    {item.value}
                  </span>
                  <span className='text-[10px] text-white/60 tracking-wide font-medium mt-0.5'>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
            <Button className='bg-[#F1B84D] text-black text-xs font-bold py-1 pl-4 pr-1 rounded-full flex items-center gap-3 shadow-lg hover:bg-[#e0aa43] transition-all group'>
              Contact Me
              <span className='w-7 h-7 rounded-full bg-[#1A1A1A] text-white flex items-center group-hover:translate-x-0.5 transition-transform'>
                <ArrowRight className='w-4 h-4' />
              </span>
            </Button>
          </div>
        </div>
        <div className='absolute bottom-2 z-20 flex flex-col items-center gap-1 opacity-60 text-[10px] tracking-widest uppercase font-medium'>
          <span>Scroll Down</span>
          <span className='animate-bounce'>🖱️</span>
        </div>
      </div>
    </section>
  );
}
