import Link from 'next/link';
import type { Product } from '@/lib/products';

interface ItemCardProps {
  item: Product;
  categorySlug: string;
}

export default function ItemCard({ item, categorySlug }: ItemCardProps) {
  return (
    <div>
      <Link href={`/category/${categorySlug}/${item.id}`}>
        <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group">
          <div className="relative h-56 overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-slate-700 transition-colors">
              {item.name}
            </h3>
            <p className="text-slate-600 text-sm mb-2">
              {item.description}
            </p>
            {/* <p className="text-lg font-semibold text-slate-800">
              {item.price}
            </p> */}
          </div>
        </div>
      </Link>
    </div>
  );
}
