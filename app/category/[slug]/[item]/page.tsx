import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ImageGallery from '@/components/ImageGallery';
import { getCategoryBySlug, getProductById } from '@/lib/products';

export default function ItemPage({
  params,
}: {
  params: { slug: string; item: string };
}) {
  const category = getCategoryBySlug(params.slug);
  const product = getProductById(params.item);

  if (!category || !product || product.category !== category.slug) {
    notFound();
  }

  const images = [
    product.image,
    'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg',
    'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg',
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={`/category/${category.slug}`}
            className="inline-flex items-center space-x-2 text-slate-600 hover:text-slate-900 mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to {category.name}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ImageGallery images={images} itemName={product.name} />

            <div>
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="mb-4">
                  <span className="inline-block px-4 py-1 bg-slate-100 text-slate-700 text-sm font-medium rounded-full">
                    {category.name}
                  </span>
                </div>

                <h1 className="text-4xl font-bold text-slate-900 mb-4">
                  {product.name}
                </h1>

                {/* <div className="text-2xl font-bold text-slate-800 mb-6">
                  {product.price}
                </div> */}

                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  {product.description}
                </p>

                <div className="border-t border-slate-200 pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">
                    Product Details
                  </h3>
                  <ul className="space-y-3 text-slate-600">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-slate-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>High-quality sorted items</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-slate-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>Available for bulk orders</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-slate-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>Full container options available</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-slate-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>Competitive wholesale pricing</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 space-y-4">
                  <a
                    href="/#contact"
                    className="block w-full bg-slate-800 text-white text-center py-4 px-6 rounded-lg font-medium hover:bg-slate-700 transition-colors"
                  >
                    Contact for Pricing
                  </a>
                  <p className="text-sm text-slate-500 text-center">
                    Get in touch for bulk orders and container quotes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}

export function generateStaticParams() {
 return [
  // ====== EUROPE ======
  { slug: 'europe', item: '1' },
  { slug: 'europe', item: '2' },
  { slug: 'europe', item: '3' },
  { slug: 'europe', item: '4' },
  { slug: 'europe', item: '5' },
  { slug: 'europe', item: '6' },
  { slug: 'europe', item: '7' },
  { slug: 'europe', item: '8' },
  { slug: 'europe', item: '9' },

  // ====== USA ======
  { slug: 'usa', item: '10' },
  { slug: 'usa', item: '11' },
  { slug: 'usa', item: '12' },
  { slug: 'usa', item: '13' },
  { slug: 'usa', item: '14' },

  // ====== CHINA & KOREA ======
  { slug: 'china-korea', item: '15' },
  { slug: 'china-korea', item: '16' },
  { slug: 'china-korea', item: '17' },
  { slug: 'china-korea', item: '18' },
  { slug: 'china-korea', item: '19' },

  // ====== UK ======
  { slug: 'uk', item: '20' },
  { slug: 'uk', item: '21' },
  { slug: 'uk', item: '22' },
  { slug: 'uk', item: '23' },
];

}
