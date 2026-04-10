import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Navbar = () => {
  const location = useLocation();
  
  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-on-surface/5 h-20">
      <div className="max-w-screen-2xl mx-auto px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="font-headline font-bold text-2xl text-primary uppercase tracking-tighter">
            Xuân Hòa PC
          </Link>
          
          <div className="hidden lg:flex items-center gap-6 ml-8">
            <Link to="/" className={cn("font-headline text-sm uppercase tracking-wide transition-colors hover:text-primary", location.pathname === '/' ? "text-primary border-b-2 border-primary" : "text-on-surface/70")}>
              Cấu hình
            </Link>
            <Link to="#" className="font-headline text-sm uppercase tracking-wide text-on-surface/70 transition-colors hover:text-primary">
              Khuyến mãi
            </Link>
            <Link to="#" className="font-headline text-sm uppercase tracking-wide text-on-surface/70 transition-colors hover:text-primary">
              Hỗ trợ
            </Link>
            <Link to="#" className="font-headline text-sm uppercase tracking-wide text-on-surface/70 transition-colors hover:text-primary">
              Cộng đồng
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface/40 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Tìm kiếm linh kiện..." 
              className="bg-surface-lowest border-none rounded-sm py-2 pl-10 pr-4 text-sm w-64 focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <button className="text-on-surface/70 hover:text-primary transition-colors">
              <User className="w-5 h-5" />
            </button>
            <Link to="/cart" className="text-on-surface/70 hover:text-primary transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 bg-primary-container text-on-primary-container text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                3
              </span>
            </Link>
            <button className="lg:hidden text-on-surface/70 hover:text-primary transition-colors">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
