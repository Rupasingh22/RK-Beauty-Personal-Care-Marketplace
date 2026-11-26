import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Category } from '../../types';

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group relative flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-rose/20 shadow-luxury hover:shadow-luxury-hover transition-all duration-500 transform hover:-translate-y-1.5"
    >
      {/* Category Image with Gradient Overlay */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
        
        {/* Subtitle Pill on Image */}
        <div className="absolute top-4 left-4">
          <span className="inline-block bg-white/90 backdrop-blur text-burgundy text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
            {category.tagline}
          </span>
        </div>

        {/* Name on Image */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-serif text-2xl font-bold text-white tracking-wide drop-shadow-md">
            {category.name}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-2">
          {category.description}
        </p>

        {/* Subcategories tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {category.subcategories.slice(0, 4).map((sub) => (
            <span
              key={sub}
              className="text-[10px] font-medium bg-ivory text-charcoal/80 border border-nude px-2 py-0.5 rounded-md"
            >
              {sub}
            </span>
          ))}
          {category.subcategories.length > 4 && (
            <span className="text-[10px] font-semibold text-gold-dark px-1 py-0.5">
              +{category.subcategories.length - 4} more
            </span>
          )}
        </div>

        {/* Action Link */}
        <div className="mt-auto pt-3 border-t border-rose/10 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-burgundy group-hover:text-gold-dark transition-colors">
            Discover Collection
          </span>
          <div className="w-8 h-8 rounded-full bg-ivory flex items-center justify-center text-burgundy group-hover:bg-burgundy group-hover:text-white transition-all">
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
};
