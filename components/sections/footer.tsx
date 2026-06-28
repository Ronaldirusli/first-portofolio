'use client';

import Image from 'next/image';
import Socialmedia from '@/public/Socialmedia.png';
import Socialmedia1 from '@/public/Socialmedia1.png';
import Socialmedia2 from '@/public/Socialmedia2.png';
import Socialmedia3 from '@/public/Socialmedia3.png';

export default function Footer() {
  return (
    <footer className='w-full bg-[#FDFBF7] text-[#1A1A1A] pt-20 relative'>
      <div className='max-w-6xl mx-auto px-6 md:px-12 lg:px-24 pb-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-end'>
        {/* SISI KIRI: Ajakan & Mini Preview Project */}
        <div className='space-y-6'>
          <div className='space-y-2'>
            <h2 className='text-2xl md:text-3xl font-black tracking-tight text-gray-900'>
              Let&apos;s Work Together
            </h2>
            <p className='text-xs text-gray-400 font-medium leading-relaxed max-w-sm'>
              Have a project in mind or just want to say hi? Drop me a message —
              I&apos;d love to hear from you.
            </p>
          </div>

          {/* Deretan screenshot proyek mini */}
          <div className='flex gap-3 opacity-80 pt-2'>
            {['/portofolio1.png', '/portofolio2.png', '/portofolio3.png'].map(
              (image, index) => (
                <div
                  key={`portofolio-${index}`}
                  className='w-20 aspect-4/3 rounded-lg bg-gray-200 border border-gray-300 overflow-hidden shadow-sm'
                >
                  <Image
                    src={image}
                    alt={`Portofolio ${index + 1}`}
                    width={100}
                    height={100}
                    className='w-full h-full object-cover'
                  />
                </div>
              )
            )}
          </div>
        </div>

        {/* SISI KANAN: Kotak Form Putih Melayang + Karakter Ilustrasi */}
        <div className='relative pt-12'>
          {/* Karakter Ilustrasi (Mengintip di atas Form) */}
          <div className='absolute -top-9.5 right-8 md:right-16 w-28 h-24 pointer-events-none z-10'>
            <Image
              src='/people.png'
              alt='Character Ilustration'
              width={100}
              height={100}
              className='w-full h-full object-contain'
            ></Image>
          </div>

          {/* Kotak Putih Form */}
          <div className='bg-white border border-gray-100 rounded-[2rem] p-6 md:p-8 shadow-sm space-y-4 relative z-0'>
            <div className='space-y-1'>
              <label className='text-[10px] font-black text-gray-700 uppercase tracking-wider block'>
                Name
              </label>
              <input
                type='text'
                placeholder='Enter your name'
                className='w-full px-4 py-2 text-xs rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-[#9E3C62] transition-colors'
              />
            </div>

            <div className='space-y-1'>
              <label className='text-[10px] font-black text-gray-700 uppercase tracking-wider block'>
                Email
              </label>
              <input
                type='email'
                placeholder='Enter your email'
                className='w-full px-4 py-2 text-xs rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-[#9E3C62] transition-colors'
              />
            </div>

            <div className='space-y-1'>
              <label className='text-[10px] font-black text-gray-700 uppercase tracking-wider block'>
                Message
              </label>
              <textarea
                rows={3}
                placeholder='Enter your message'
                className='w-full px-4 py-2 text-xs rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-[#9E3C62] transition-colors resize-none'
              />
            </div>

            <button className='w-full bg-[#9E3C62] text-white hover:bg-[#863554] text-xs font-bold py-2.5 rounded-full shadow-md transition-colors uppercase tracking-wider'>
              Let&apos;s Talk
            </button>
          </div>
        </div>
      </div>

      {/* STRIP HITAM COPYRIGHT PALING BAWAH */}
      <div className='w-full bg-[#141414] text-white/50 text-[13px] py-4 px-6 md:px-12 lg:px-24 flex flex-col sm:flex-row justify-between items-center gap-3'>
        <span>© 2026 Edwin Anderson. All rights reserved.</span>

        {/* Ikon Sosial Media */}
        <div className='flex gap-4 text-white/60'>
          <a href='#' className='hover:opacity-90 transition-opacity'>
            <Image src={Socialmedia} alt='social 1' width={18} height={18} />
          </a>
          <a href='#' className='hover:opacity-90 transition-opacity'>
            <Image src={Socialmedia1} alt='social 2' width={18} height={18} />
          </a>
          <a href='#' className='hover:opacity-90 transition-opacity'>
            <Image src={Socialmedia2} alt='social 3' width={18} height={18} />
          </a>
          <a href='#' className='hover:opacity-90 transition-opacity'>
            <Image src={Socialmedia3} alt='social 4' width={18} height={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
