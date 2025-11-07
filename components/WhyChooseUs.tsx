// 'use client';

// import { motion, AnimatePresence } from 'framer-motion';
// import { useState } from 'react';
// import { Globe, Shield, TrendingUp, Truck, Users, Recycle, ChevronLeft, ChevronRight } from 'lucide-react';

// const features = [
//   {
//     icon: Globe,
//     title: 'Global Sourcing Network',
//     description: 'We import high-quality used clothing, shoes, and household textiles directly from the USA, Europe, China, Korea, and the UK, ensuring consistent quality and variety for our customers.',
//   },
//   {
//     icon: Shield,
//     title: 'Quality Sorting & Grading',
//     description: 'Our dedicated sorting and grading center carefully inspects and categorizes each item to maintain quality standards. This allows us to deliver goods that meet specific market needs.',
//   },
//   {
//     icon: TrendingUp,
//     title: 'Competitive Wholesale Pricing',
//     description: 'With strong supplier relationships and efficient logistics, we offer highly competitive prices — whether you buy by kilogram, by bale, or by full container.',
//   },
//   {
//     icon: Truck,
//     title: 'Nationwide Delivery',
//     description: 'We provide delivery services all across Pakistan, making it easy for customers in any region to receive their goods promptly and safely.',
//   },
//   {
//     icon: Users,
//     title: 'Trusted Experience',
//     description: 'With years of experience in the import and wholesale business, YAK Trading has built long-term relationships based on trust, transparency, and reliability.',
//   },
//   {
//     icon: Recycle,
//     title: 'Sustainable Textile Reuse',
//     description: 'By promoting the reuse of global textile goods, we play a role in reducing waste and supporting environmental sustainability in Pakistan\'s textile market.',
//   },
// ];

// export default function WhyChooseUs() {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const totalSlides = Math.ceil(features.length / 3);

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % totalSlides);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
//   };

//   const getCurrentFeatures = () => {
//     const startIndex = currentSlide * 3;
//     return features.slice(startIndex, startIndex + 3);
//   };

//   return (
//     <section id="why-us" className="py-24 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial={{ y: 30, opacity: 0 }}
//           whileInView={{ y: 0, opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
//             Why Choose YAK Trading
//           </h2>
//           <p className="text-lg text-slate-600 max-w-2xl mx-auto">
//             We believe that our customers deserve the best — reliable products, fair pricing, and professional service. Here's what makes us stand out in Pakistan's used clothing and textile import industry.
//           </p>
//         </motion.div>

//         {/* Carousel Container */}
//         <div className="relative">
//           {/* Navigation Buttons */}
//           <button
//             onClick={prevSlide}
//             disabled={currentSlide === 0}
//             className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-slate-800 hover:bg-slate-700 text-white rounded-full p-3 shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             <ChevronLeft className="w-6 h-6" />
//           </button>

//           <button
//             onClick={nextSlide}
//             disabled={currentSlide === totalSlides - 1}
//             className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-slate-800 hover:bg-slate-700 text-white rounded-full p-3 shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             <ChevronRight className="w-6 h-6" />
//           </button>

//           {/* Carousel Content */}
//           <div className="overflow-hidden">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={currentSlide}
//                 initial={{ opacity: 0, x: 50 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -50 }}
//                 transition={{ duration: 0.5, ease: "easeInOut" }}
//                 className="grid grid-cols-1 md:grid-cols-3 gap-8"
//               >
//                 {getCurrentFeatures().map((feature, index) => (
//                   <motion.div
//                     key={feature.title}
//                     initial={{ y: 50, opacity: 0 }}
//                     animate={{ y: 0, opacity: 1 }}
//                     transition={{ delay: index * 0.1, duration: 0.6 }}
//                     whileHover={{ y: -10, transition: { duration: 0.3 } }}
//                     className="bg-slate-50 rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300"
//                   >
//                     <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-800 rounded-full mb-6">
//                       <feature.icon className="w-8 h-8 text-white" />
//                     </div>
//                     <h3 className="text-xl font-bold text-slate-900 mb-3">
//                       {feature.title}
//                     </h3>
//                     <p className="text-slate-600 leading-relaxed">
//                       {feature.description}
//                     </p>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             </AnimatePresence>
//           </div>

//           {/* Slide Indicators */}
//           <div className="flex justify-center mt-8 space-x-2">
//             {Array.from({ length: totalSlides }).map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setCurrentSlide(index)}
//                 className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                   index === currentSlide ? 'bg-slate-800 w-8' : 'bg-slate-300'
//                 }`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Globe, Shield, TrendingUp, Truck, Users, Recycle, ChevronLeft, ChevronRight } from 'lucide-react';

const features = [
  {
    icon: Globe,
    title: 'Global Sourcing Network',
    description: 'We import high-quality used clothing, shoes, and household textiles directly from the USA, Europe, China, Korea, and the UK, ensuring consistent quality and variety for our customers.',
  },
  {
    icon: Shield,
    title: 'Quality Sorting & Grading',
    description: 'Our dedicated sorting and grading center carefully inspects and categorizes each item to maintain quality standards. This allows us to deliver goods that meet specific market needs.',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Wholesale Pricing',
    description: 'With strong supplier relationships and efficient logistics, we offer highly competitive prices — whether you buy by kilogram, by bale, or by full container.',
  },
  {
    icon: Truck,
    title: 'Nationwide Delivery',
    description: 'We provide delivery services all across Pakistan, making it easy for customers in any region to receive their goods promptly and safely.',
  },
  {
    icon: Users,
    title: 'Trusted Experience',
    description: 'With years of experience in the import and wholesale business, YAK Trading has built long-term relationships based on trust, transparency, and reliability.',
  },
  {
    icon: Recycle,
    title: 'Sustainable Textile Reuse',
    description: 'By promoting the reuse of global textile goods, we play a role in reducing waste and supporting environmental sustainability in Pakistan\'s textile market.',
  },
];

export default function WhyChooseUs() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [itemsPerSlide, setItemsPerSlide] = useState(3);
  const totalSlides = Math.ceil(features.length / itemsPerSlide);

  // Handle responsive items per slide
  useEffect(() => {
    const updateItemsPerSlide = () => {
      if (window.innerWidth < 640) {
        setItemsPerSlide(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerSlide(2);
      } else {
        setItemsPerSlide(3);
      }
    };

    updateItemsPerSlide();
    window.addEventListener('resize', updateItemsPerSlide);
    
    return () => window.removeEventListener('resize', updateItemsPerSlide);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const getCurrentFeatures = () => {
    const startIndex = currentSlide * itemsPerSlide;
    return features.slice(startIndex, startIndex + itemsPerSlide);
  };

  return (
    <section id="why-us" className="py-12 sm:py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 px-4">
            Why Choose YAK Trading
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto px-4">
            We believe that our customers deserve the best — reliable products, fair pricing, and professional service. Here's what makes us stand out in Pakistan's used clothing and textile import industry.
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons - Hidden on mobile, visible on tablet and up */}
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-4 z-10 bg-slate-800 hover:bg-slate-700 text-white rounded-full p-2 lg:p-3 shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>

          <button
            onClick={nextSlide}
            disabled={currentSlide === totalSlides - 1}
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-4 z-10 bg-slate-800 hover:bg-slate-700 text-white rounded-full p-2 lg:p-3 shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>

          {/* Mobile Navigation Buttons */}
          <div className="sm:hidden flex justify-center space-x-4 mb-6">
            <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="bg-slate-800 hover:bg-slate-700 text-white rounded-full p-3 shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              disabled={currentSlide === totalSlides - 1}
              className="bg-slate-800 hover:bg-slate-700 text-white rounded-full p-3 shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Carousel Content */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className={`grid grid-cols-1 ${itemsPerSlide >= 2 ? 'sm:grid-cols-2' : ''} ${itemsPerSlide >= 3 ? 'lg:grid-cols-3' : ''} gap-4 sm:gap-6 lg:gap-8`}
              >
                {getCurrentFeatures().map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    whileHover={{ y: -10, transition: { duration: 0.3 } }}
                    className="bg-slate-50 rounded-xl p-6 sm:p-8 text-center hover:shadow-xl transition-all duration-300"
                  >
                    <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-slate-800 rounded-full mb-4 sm:mb-6">
                      <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 sm:mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-6 sm:mt-8 space-x-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-slate-800 w-6 sm:w-8' : 'bg-slate-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}