'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah Williams',
    country: 'United Kingdom',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5,
    text: 'Absolutely amazing quality! I received premium sorted items exactly as described. YAK Trading’s service is fast and professional.',
  },
  {
    name: 'Michael Chen',
    country: 'China',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 4,
    text: 'Great experience importing items for my business. The team at YAK Trading is friendly, honest, and always on time.',
  },
  {
    name: 'Aisha Khan',
    country: 'Pakistan',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    rating: 5,
    text: 'I love their product variety and the quality is top-notch. Perfect for small resellers like me who want authentic imports.',
  },
  {
    name: 'John Smith',
    country: 'USA',
    image: 'https://randomuser.me/api/portraits/men/74.jpg',
    rating: 5,
    text: 'Professional team with great communication. Highly recommend YAK Trading for anyone looking for reliable sourcing partners.',
  },
];

export default function CustomerReviews() {
  return (
    <section className=" bg-slate-50 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-slate-800 mb-4"
        >
          What Our Customers Say
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-slate-600 max-w-2xl mx-auto text-lg"
        >
          Hear from our valued customers around the world who trust YAK Trading for premium imported goods.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {reviews.map((review, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl transition-all duration-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <img
              src={review.image}
              alt={review.name}
              className="w-20 h-20 rounded-full mb-4 object-cover border-4 border-slate-100"
            />
            <h3 className="text-xl font-semibold text-slate-800 mb-1">{review.name}</h3>
            <p className="text-slate-500 text-sm mb-2">{review.country}</p>
            <div className="flex justify-center mb-3">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">{review.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
