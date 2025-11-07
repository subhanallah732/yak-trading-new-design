'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import hero_1 from '@/assets/hero_1.jpeg';
import hero_3 from '@/assets/hero_2.jpeg';
import hero_2 from '@/assets/hero_4.jpeg';
import hero_4 from '@/assets/hero3.jpeg';

const heroImages = [
  hero_1.src,
  hero_2.src,
  hero_3.src,
  hero_4.src,
];

const categories = [
  { name: 'UK & Europe', slug: 'uk-europe', description: 'Premium sorted items', count: '15+ Items' },
  { name: 'USA', slug: 'usa', description: 'American sourced goods', count: '5+ Items' },
  { name: 'China & Korea', slug: 'china-korea', description: 'Quality Asian imports', count: '5+ Items' },
  { name: 'Dubai', slug: 'dubai', description: 'Quality Sorted items', count: '5+ Items' },
];

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen pt-20 overflow-hidden">
      {/* Hero Image */}
      <div className="h-[50vh] sm:h-[55vh] md:h-[65vh] relative">
        <AnimatePresence>
          <motion.img
            key={currentImageIndex}
            src={heroImages[currentImageIndex]}
            alt="YAK Trading"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />

        <div className="relative h-full flex flex-col items-center justify-center text-white px-4">
          <h1 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-center mb-3">
            YAK Trading
          </h1>
          <p className="text-xs sm:text-lg md:text-xl text-center max-w-2xl">
            Global Imports, Local Excellence
          </p>
          <p className="text-[10px] sm:text-sm md:text-base mt-1 text-center max-w-xl text-white/90">
            Premium used sorted items from UK, Europe, China, Korea, and USA
          </p>
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white" />
        </div>
      </div>

      {/* Category Cards */}
      <div className="bg-slate-50 py-10">
        <div className="max-w-7xl mx-auto px-3 sm:px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-6">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`#categories`}
                className="bg-white rounded-lg shadow-md px-2 py-4 sm:p-5 text-center cursor-pointer 
                           hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <h3 className="text-[12px] sm:text-lg font-bold text-slate-800 mb-1 leading-tight">
                  {category.name}
                </h3>
                <p className="text-[9px] sm:text-sm text-slate-600 mb-2">
                  {category.description}
                </p>
                <span className="px-2 sm:px-3 py-1 bg-slate-100 rounded-full text-[9px] sm:text-xs font-semibold text-slate-700">
                  {category.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
