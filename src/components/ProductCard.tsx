import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '@/src/constants';
import { cn } from '@/src/lib/utils';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="group block bg-surface-low p-1 rounded-sm transition-all hover:bg-surface-high">
      <div className="aspect-square bg-surface-lowest overflow-hidden relative rounded-sm">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {product.isHot && (
          <div className="absolute top-4 right-4 bg-primary-container text-on-primary-container text-[10px] font-black px-2 py-1 rounded-sm">
            BÁN CHẠY
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
            {product.category}
          </span>
          <div className="flex items-center gap-1 text-primary">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-[10px] font-bold">{product.rating}</span>
          </div>
        </div>
        
        <h4 className="font-headline font-bold text-sm text-on-surface mb-6 line-clamp-2 h-10">
          {product.name}
        </h4>
        
        <div className="flex justify-between items-center">
          <span className="font-headline font-bold text-lg">
            {product.price.toLocaleString('vi-VN')}₫
          </span>
          <button className="bg-primary text-surface p-2 rounded-sm transition-transform active:scale-95">
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Link>
  );
};
