import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Brand } from '../../types';

interface BrandCardProps {
  brand: Brand;
}

export const BrandCard: React.FC<BrandCardProps> = ({ brand }) => {
  return (
    <Link
      to={`/brand/${brand.slug}`}
      className="group relative flex flex-col bg-white rounded-xl border border-rose/20 overflow-hidden shadow-luxury hover:shadow-luxury-hover transition-all duration-300 transform hover:-translate-y-1"
    >
      {/* Brand Banner Thumbnail */}
      <div className="relative h-28 w-full overflow-hidden bg-ivory">
        <img
          src={brand.banner}
          alt={brand.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Origin Pill */}
        <span className="absolute top-2.5 right-2.5 bg-black/50 backdrop-blur text-white text-[10px] px-2 py-0.5 rounded-full font-medium tracking-wider">
          {brand.origin.split(',')[0]}
        </span>
      </div>

      {/* Brand Logo & Content */}
      <div className="p-4 pt-0 relative flex flex-col flex-1">
        {/* Overlapping Avatar */}
        <div className="-mt-8 mb-2 flex items-center justify-between">
          <div className="w-14 h-14 rounded-xl border-2 border-white shadow-md overflow-hidden bg-white">
            <img
              src={brand.logo}
              alt={`${brand.name} logo`}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-[11px] font-semibold text-gold-dark uppercase tracking-wider">
            Est. {brand.foundedYear}
          </span>
        </div>

        {/* Title */}
        <div className="flex items-center justify-between mb-1.5">
          <h3 className="font-serif text-lg font-bold text-charcoal group-hover:text-burgundy transition-colors">
            {brand.name}
          </h3>
          <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-burgundy group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </div>

        {/* Tag & Description */}
        <p className="text-xs text-gray-500 line-clamp-2 mb-3 leading-relaxed">
          {brand.description}
        </p>

        {/* Footer info */}
        <div className="mt-auto pt-2 border-t border-rose/10 flex items-center justify-between text-[11px] text-gray-400 font-medium">
          <span className="capitalize">{brand.categorySlug.replace('-', ' ')}</span>
          <span className="text-burgundy font-semibold group-hover:underline">Explore 50 Products →</span>
        </div>
      </div>
    </Link>
  );
};
