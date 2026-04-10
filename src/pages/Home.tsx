import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Gauge, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '@/src/constants';
import { ProductCard } from '@/src/components/ProductCard';

export const Home = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);
  
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] bg-surface-lowest flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/40 to-transparent z-10" />
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAorQbwnRpxM9MW3oLKFWko4wFAVO7ES8z8hJJ3GXE0nZQYNaLZpplKm2CRPCaM-YlXbCc05zn62wyh_g7dLt7tMmRZDJGPQOg8zjYEYJimvYaiqdZMka3uWCFfdnBua_t2gu1z3TIr6ZRJJNwjDse4wn-VXQf5L4Usq620hAvXwOAgWRJNxFF8VVpoqII4kFAugu5upROtG3w31Xul3lf1hCMsHL6k3yZtAUEjiNlUVk09-PE508f7myPCyNu3F991TEuvfpXBMes" 
          alt="RTX 4090" 
          className="absolute right-0 top-0 h-full w-[70%] object-cover object-right"
          referrerPolicy="no-referrer"
        />
        
        <div className="container mx-auto px-6 relative z-20">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary font-bold text-sm tracking-[0.3em] uppercase block mb-4"
            >
              HIỆU NĂNG ĐỈNH CAO
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-headline font-bold text-6xl lg:text-8xl mb-6 leading-[0.9]"
            >
              RTX 4090 <br />
              <span className="text-primary">DÒNG ULTIMATE</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-on-surface/70 mb-10 max-w-lg leading-relaxed"
            >
              Thiết kế cho những ai không chấp nhận sự thỏa hiệp. Bộ nhớ 24GB G6X, DLSS 3.0 và hệ thống tản nhiệt tiên tiến nhất từng được chế tạo.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex gap-4"
            >
              <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary-container font-bold px-8 py-4 rounded-sm tracking-widest uppercase text-sm kinetic-glow transition-transform hover:scale-105 active:scale-95">
                TÙY CHỈNH NGAY
              </button>
              <button className="bg-surface-high border border-on-surface/10 text-on-surface font-bold px-8 py-4 rounded-sm tracking-widest uppercase text-sm transition-colors hover:bg-surface-highest">
                XEM THÔNG SỐ
              </button>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-12 right-12 hidden md:flex gap-8 text-right z-20">
          <div>
            <span className="text-[10px] text-on-surface/40 uppercase tracking-widest block mb-1">XUNG NHỊP NHÂN</span>
            <span className="font-headline font-bold text-3xl text-primary">2.52 GHZ</span>
          </div>
          <div className="w-px bg-on-surface/10 h-12" />
          <div>
            <span className="text-[10px] text-on-surface/40 uppercase tracking-widest block mb-1">NHIỆT ĐỘ TẢI</span>
            <span className="font-headline font-bold text-3xl text-primary">62°C</span>
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-24 px-6">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-headline font-bold text-3xl uppercase">
                LINH KIỆN <span className="text-primary">PHỔ BIẾN</span>
              </h2>
              <div className="h-1 w-20 bg-primary mt-3" />
            </div>
            <Link to="#" className="text-primary font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:opacity-80 transition-opacity">
              XEM TẤT CẢ DANH MỤC <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-24 px-6 bg-surface-lowest">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/5 blur-[80px] rounded-full" />
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfqR0nMqiu-dmcXqnsA2hC1uFfcP5XkB2RXtmxYRop0RElSXJ7oGLD1QegBcy11GPQmW3zy3vATTmTjmnoh45G-Ba8xdEYs1-HEnJxYIQLkFu7cu0yz698snQeBthsZIISuXEdRH6zAP-B20h6JfdnbmgtWgFEOO2zyUdTWQLI3upW-l4UX7P7_wbsBrnTcScZJUcrs9Qwxr3fEuyJEdySce77YH4Mc6d_2krnbR-o9Kmyia9IgE6DRdVKwtTYgZWt552F7JO87l0" 
              alt="Technology" 
              className="w-full rounded-sm border border-on-surface/5 relative z-10"
              referrerPolicy="no-referrer"
            />
          </div>

          <div>
            <h2 className="font-headline font-bold text-4xl lg:text-5xl mb-8 leading-tight">
              THIẾT KẾ CHO <br />
              <span className="text-primary">SỨC MẠNH TUYỆT ĐỐI</span>
            </h2>
            <p className="text-lg text-on-surface/50 mb-12 leading-relaxed">
              Chúng tôi không chỉ bán linh kiện; chúng tôi tuyển chọn những hệ thống phần cứng ưu tú được thiết kế để phá vỡ mọi giới hạn của máy tính hiện đại. Mọi thành phần trong danh mục của chúng tôi đều trải qua các bài kiểm tra nhiệt độ và độ ổn định khắt khe.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-16 h-16 bg-surface-high rounded-sm flex items-center justify-center flex-shrink-0">
                  <Gauge className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h6 className="font-headline font-bold text-sm tracking-widest uppercase mb-2">KHÔNG NGHẼN CỔ CHAI</h6>
                  <p className="text-sm text-on-surface/40">Các sự kết hợp được chuyên gia phối ghép để đạt hiệu năng tối ưu.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-16 h-16 bg-surface-high rounded-sm flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h6 className="font-headline font-bold text-sm tracking-widest uppercase mb-2">CHỨNG NHẬN CHUYÊN GIA</h6>
                  <p className="text-sm text-on-surface/40">Đảm bảo hàng chính hãng và hiệu suất vượt trội trên từng linh kiện.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
