import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShoppingCart, Bolt, ShieldCheck, Truck, ChevronDown, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '@/src/constants';
import { ProductCard } from '@/src/components/ProductCard';
import { cn } from '@/src/lib/utils';

export const ProductDetail = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="py-12 px-6">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Gallery */}
          <div className="space-y-6">
            <div className="aspect-square bg-surface-lowest rounded-sm p-12 flex items-center justify-center border border-on-surface/5">
              <motion.img 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={cn("aspect-square bg-surface-low rounded-sm p-2 border transition-colors cursor-pointer", i === 1 ? "border-primary" : "border-transparent hover:border-on-surface/20")}>
                  <img src={product.image} alt="thumb" className={cn("w-full h-full object-contain", i !== 1 && "opacity-50")} referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="flex gap-2 mb-4">
              <span className="bg-surface-high text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm">CÒN HÀNG</span>
              <span className="bg-primary/10 text-primary border border-primary/20 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm">DÒNG CAO CẤP</span>
            </div>

            <h1 className="font-headline font-bold text-5xl mb-2">{product.name}</h1>
            <p className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-8">KIẾN TRÚC ADA LOVELACE</p>

            <div className="flex items-baseline gap-4 mb-10">
              <span className="font-headline font-bold text-4xl">{product.price.toLocaleString('vi-VN')}₫</span>
              {product.oldPrice && (
                <span className="text-on-surface/40 text-xl line-through">{product.oldPrice.toLocaleString('vi-VN')}₫</span>
              )}
            </div>

            {/* Accordion Specs */}
            <div className="space-y-2 mb-10">
              <div className="bg-surface-low rounded-sm overflow-hidden">
                <button className="w-full px-6 py-4 flex items-center justify-between text-primary font-bold text-xs uppercase tracking-widest">
                  <span className="flex items-center gap-2"><Bolt className="w-4 h-4" /> THÔNG SỐ KIẾN TRÚC</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                <div className="px-6 pb-6 grid grid-cols-2 gap-6">
                  {product.specs.map((spec) => (
                    <div key={spec.label}>
                      <span className="text-[10px] text-on-surface/40 uppercase font-bold block mb-1">{spec.label}</span>
                      <span className="text-sm font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary-container font-bold py-4 rounded-sm uppercase tracking-widest text-sm kinetic-glow transition-transform hover:scale-[1.02] active:scale-95">
                THÊM VÀO GIỎ
              </button>
              <button className="bg-surface-high border border-on-surface/10 text-on-surface font-bold py-4 rounded-sm uppercase tracking-widest text-sm transition-colors hover:bg-surface-highest">
                MUA TRỰC TIẾP
              </button>
            </div>

            <div className="flex gap-8">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-on-surface/50">
                <Truck className="w-4 h-4 text-primary" /> GIAO HÀNG MIỄN PHÍ
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-on-surface/50">
                <ShieldCheck className="w-4 h-4 text-primary" /> BẢO HÀNH 3 NĂM
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section className="mb-24">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-primary font-bold text-[10px] uppercase tracking-[0.3em] block mb-1">CHỨNG THỰC XÃ HỘI</span>
              <h2 className="font-headline font-bold text-4xl">Phản hồi từ cộng đồng</h2>
            </div>
            <div className="text-right">
              <div className="flex text-primary mb-1">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="font-headline font-bold text-2xl">4.9</span>
              <span className="text-on-surface/40 text-sm ml-2">(2.4k Đánh giá)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Jonathan D.', role: 'Người dùng xác thực', text: '"Hiệu năng thực sự đáng kinh ngạc. Xử lý mượt mà mọi tựa game 4K và tác vụ dựng hình 3D. Hệ thống tản nhiệt hoạt động cực kỳ yên tĩnh ngay cả khi tải nặng."' },
              { name: 'Sarah C.', role: 'Nhà sáng tạo nội dung', text: '"Thời gian chờ render giảm tới 60% so với card dòng 30-series cũ của tôi. 24GB VRAM là một bước ngoặt lớn cho các công việc xử lý texture độ phân giải cao."' },
              { name: 'Marcus K.', role: 'Game thủ chuyên nghiệp', text: '"Đắt đỏ? Đúng. Đáng đồng tiền bát gạo? Chắc chắn rồi. DLSS 3 Frame Gen giúp mọi thứ mượt mà như lụa. Đây là linh kiện tối thượng cho một dàn máy đẳng cấp."' }
            ].map((review, i) => (
              <div key={i} className="bg-surface-low p-8 rounded-sm border-l border-primary/10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                      {review.name[0]}
                    </div>
                    <div>
                      <div className="text-sm font-bold">{review.name}</div>
                      <div className="text-primary text-[10px] font-bold uppercase tracking-wider">{review.role}</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-on-surface/30 uppercase font-bold">2 ngày trước</span>
                </div>
                <p className="text-sm text-on-surface/50 italic leading-relaxed mb-6 flex-1">
                  {review.text}
                </p>
                <div className="flex text-primary">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        <section>
          <div className="flex items-center gap-6 mb-12">
            <h2 className="font-headline font-bold text-2xl uppercase whitespace-nowrap">Hoàn thiện dàn máy của bạn</h2>
            <div className="h-px bg-on-surface/10 flex-1" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
