


// 'use client';

// import { useRef, useState } from 'react';
// import type { DubaiProduct } from '@/lib/DubaiItems';

// interface DubaiItemsProps {
//   products: DubaiProduct[];
// }

// export default function DubaiItems({ products }: DubaiItemsProps) {
//   const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
//   const [selectedMedia, setSelectedMedia] = useState<DubaiProduct | null>(null);

//   const handleVideoClick = (id: string) => {
//     // Stop all videos
//     Object.values(videoRefs.current).forEach((video) => {
//       if (video) {
//         video.pause();
//         video.currentTime = 0;
//       }
//     });

//     // Play the clicked video from start
//     const clickedVideo = videoRefs.current[id];
//     if (clickedVideo) {
//       clickedVideo.currentTime = 0;
//       clickedVideo.play();
//     }
//   };

//   const handleCardClick = (product: DubaiProduct) => {
//     if (product.type === 'video') {
//       handleVideoClick(product.id);
//     }
//     setSelectedMedia(product);
//   };

//   const closeModal = () => {
//     setSelectedMedia(null);
//     // Stop all videos when modal closes
//     Object.values(videoRefs.current).forEach((video) => {
//       if (video) {
//         video.pause();
//         video.currentTime = 0;
//       }
//     });
//   };

//   return (
//     <section id="dubai-items" className="py-24 bg-slate-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
//             Dubai Collection
//           </h2>
//           <p className="text-lg text-slate-600 max-w-2xl mx-auto">
//             Explore our exclusive collection of Dubai videos and images
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {products.map((product) => (
//             <div
//               key={product.id}
//               className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group relative"
//               onClick={() => handleCardClick(product)}
//             >
//               <div className="relative h-64 overflow-hidden">
//                 {product.type === 'video' ? (
//                   <video
//                     ref={(el) => {
//                       videoRefs.current[product.id] = el;
//                     }}
//                     src={product.src}
//                     className="w-full h-full object-cover border-2 border-transparent group-hover:border-blue-500 transition-all duration-300"
//                     autoPlay
//                     muted
//                     loop
//                     playsInline
//                   />
//                 ) : (
//                   <img
//                     src={product.src}
//                     alt={product.title}
//                     className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//                   />
//                 )}

//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
//                 <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
//                   <h3 className="text-xl font-bold mb-2">{product.title}</h3>
//                   <p className="text-white/90 text-sm capitalize">{product.type}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Full Screen Modal */}
//         {selectedMedia && (
//           <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
//             <button
//               onClick={closeModal}
//               className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors duration-200 z-10 bg-black/50 rounded-full p-2"
//             >
//               <svg
//                 className="w-8 h-8"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               </svg>
//             </button>

//             <div className="relative max-w-4xl max-h-full w-full h-auto">
//               {selectedMedia.type === 'video' ? (
//                 <video
//                   src={selectedMedia.src}
//                   className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
//                   autoPlay
//                   controls
//                   muted
//                   loop
//                 />
//               ) : (
//                 <img
//                   src={selectedMedia.src}
//                   alt={selectedMedia.title}
//                   className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
//                 />
//               )}
              
//               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
//                 <h3 className="text-xl font-bold text-white mb-2">
//                   {selectedMedia.title}
//                 </h3>
//                 <p className="text-white/90 text-sm capitalize">
//                   {selectedMedia.type}
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }


'use client';

import { useState } from 'react';
import { Play, X } from 'lucide-react';
import type { DubaiProduct } from '@/lib/DubaiItems';
import Navbar from './Navbar';

interface DubaiItemsProps {
  products: DubaiProduct[];
}

export default function DubaiItems({ products }: DubaiItemsProps) {
  const [selectedItem, setSelectedItem] = useState<DubaiProduct | null>(null);

  const handleItemClick = (product: DubaiProduct) => {
    setSelectedItem(product);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  return (
    <section id="dubai-items" className="py-24 bg-slate-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Dubai Collection
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Explore our exclusive collection of Dubai videos and images
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group"
              onClick={() => handleItemClick(product)}
            >
              <div className="relative h-64 overflow-hidden">
                {product.type === 'video' ? (
                  <>
                    <video
                      src={product.src}
                      className="w-full h-full object-cover"
                      muted // ensures it's always muted
                      loop
                      playsInline
                      
                      
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center transform transition-transform group-hover:scale-110">
                        <Play className="w-6 h-6 text-slate-900 ml-1" />
                      </div>
                    </div>
                  </>
                ) : (
                  <img
                    src={product.src}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">{product.title}</h3>
                  <p className="text-white/90 text-sm capitalize">
                    {product.type}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for displaying selected item */}
        {selectedItem && (
          <div 
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
            onClick={closeModal}
          >
            <div 
              className="relative max-w-4xl max-h-full w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Cross button for both images and videos */}
              <button
                onClick={closeModal}
                className="absolute -top-12 right-0 text-white hover:text-slate-300 transition-colors z-10 bg-black/50 rounded-full p-2 hover:bg-black/70"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="bg-white rounded-xl overflow-hidden relative">
                {/* Additional close button inside the modal */}
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 z-20 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                
                {selectedItem.type === 'video' ? (
                  <video
                    src={selectedItem.src}
                    className="w-full h-auto max-h-[80vh] object-contain"
                    autoPlay
                    muted
                    controls
                    playsInline
                  />
                ) : (
                  <img
                    src={selectedItem.src}
                    alt={selectedItem.title}
                    className="w-full h-auto max-h-[80vh] object-contain"
                  />
                )}
                <div className="p-6 bg-white">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {selectedItem.title}
                  </h3>
                  <p className="text-slate-600 capitalize">
                    {selectedItem.type}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}