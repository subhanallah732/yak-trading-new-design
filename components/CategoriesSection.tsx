// import Link from 'next/link';
// import { ArrowRight } from 'lucide-react';
// import type { Category } from '@/lib/products';

// interface CategoriesSectionProps {
//   categories: Category[];
// }

// export default function CategoriesSection({ categories }: CategoriesSectionProps) {
//   return (
//     <section id="categories" className="py-24 bg-slate-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
//             Our Categories
//           </h2>
//           <p className="text-lg text-slate-600 max-w-2xl mx-auto">
//             Explore our wide range of quality sorted items from around the world
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {categories.map((category) => (
//             <div key={category.id}>
//               <Link href={`/category/${category.slug}`}>
//                 <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group">
//                   <div className="relative h-64 overflow-hidden">
//                     <img
//                       src={category.image}
//                       alt={category.name}
//                       className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
//                     <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
//                       <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
//                       <p className="text-white/90 text-sm">{category.description}</p>
//                     </div>
//                   </div>
//                   <div className="p-6">
//                     <div className="flex items-center justify-between text-slate-700 font-medium group-hover:text-slate-900 transition-colors">
//                       <span>View All Items</span>
//                       <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" />
//                     </div>
//                   </div>
//                 </div>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Category } from '@/lib/products';

interface CategoriesSectionProps {
  categories: Category[];
}

export default function CategoriesSection({ categories }: CategoriesSectionProps) {
  return (
    <section id="categories" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Our Categories
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Explore our wide range of quality sorted items from around the world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div key={category.id}>
              <Link href={category.slug === 'dubai' ? '/dubai' : `/category/${category.slug}`}>
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                      <p className="text-white/90 text-sm">{category.description}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-slate-700 font-medium group-hover:text-slate-900 transition-colors">
                      <span>View All Items</span>
                      <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
