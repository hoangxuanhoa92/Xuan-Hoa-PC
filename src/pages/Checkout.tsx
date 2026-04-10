import React from 'react';
import { CheckCircle2, Truck, CreditCard, Landmark, Handshake, Bolt, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export const Checkout = () => {
  const cartItems = PRODUCTS.slice(0, 2);
  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="py-12 px-6">
      <div className="max-w-screen-2xl mx-auto">
        {/* Steps */}
        <div className="flex items-center justify-center gap-4 mb-16 max-w-2xl mx-auto">
          <div className="flex flex-col items-center gap-2 flex-1">
            <div className="w-12 h-12 rounded-sm border border-primary flex items-center justify-center text-primary">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Giỏ hàng</span>
          </div>
          <div className="h-px bg-on-surface/10 flex-1 mb-6" />
          <div className="flex flex-col items-center gap-2 flex-1">
            <div className="w-12 h-12 rounded-sm bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary-container kinetic-glow">
              <Truck className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Thanh toán</span>
          </div>
          <div className="h-px bg-on-surface/10 flex-1 mb-6" />
          <div className="flex flex-col items-center gap-2 flex-1">
            <div className="w-12 h-12 rounded-sm border border-on-surface/10 flex items-center justify-center opacity-25">
              <Bolt className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-25">Hoàn tất</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Forms */}
          <div className="lg:col-span-8">
            <section className="mb-16">
              <div className="flex items-center gap-6 mb-8">
                <h2 className="font-headline font-bold text-2xl uppercase whitespace-nowrap">Thông tin giao hàng</h2>
                <div className="h-px bg-gradient-to-r from-primary/30 to-transparent flex-1" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface/40 ml-1">Họ và tên</label>
                  <input type="text" placeholder="NGUYỄN VĂN A" className="w-full bg-surface-lowest border-none rounded-sm py-4 px-6 focus:ring-1 focus:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface/40 ml-1">Số điện thoại</label>
                  <input type="tel" placeholder="+84 000-000-000" className="w-full bg-surface-lowest border-none rounded-sm py-4 px-6 focus:ring-1 focus:ring-primary" />
                </div>
                <div className="col-span-full space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface/40 ml-1">Địa chỉ</label>
                  <textarea placeholder="Số nhà, Tên đường, Phường/Xã, Quận/Huyện, Tỉnh/Thành phố" rows={3} className="w-full bg-surface-lowest border-none rounded-sm py-4 px-6 focus:ring-1 focus:ring-primary" />
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-6 mb-8">
                <h2 className="font-headline font-bold text-2xl uppercase whitespace-nowrap">Phương thức thanh toán</h2>
                <div className="h-px bg-gradient-to-r from-primary/30 to-transparent flex-1" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="relative group cursor-pointer">
                  <input type="radio" name="payment" className="peer sr-only" defaultChecked />
                  <div className="bg-surface-low border border-transparent p-8 rounded-sm text-center flex flex-col items-center transition-all peer-checked:border-primary peer-checked:bg-surface-high group-hover:bg-surface-high">
                    <CreditCard className="w-10 h-10 text-primary mb-4" />
                    <div className="font-headline font-bold text-sm mb-1">Thẻ tín dụng</div>
                    <div className="text-[10px] text-on-surface/40 uppercase font-bold">Xử lý ngay lập tức</div>
                  </div>
                </label>

                <label className="relative group cursor-pointer">
                  <input type="radio" name="payment" className="peer sr-only" />
                  <div className="bg-surface-low border border-transparent p-8 rounded-sm text-center flex flex-col items-center transition-all peer-checked:border-primary peer-checked:bg-surface-high group-hover:bg-surface-high">
                    <Landmark className="w-10 h-10 text-on-surface/40 mb-4 group-hover:text-primary transition-colors" />
                    <div className="font-headline font-bold text-sm mb-1">Chuyển khoản</div>
                    <div className="text-[10px] text-on-surface/40 uppercase font-bold">Xác minh thủ công</div>
                  </div>
                </label>

                <label className="relative group cursor-pointer">
                  <input type="radio" name="payment" className="peer sr-only" />
                  <div className="bg-surface-low border border-transparent p-8 rounded-sm text-center flex flex-col items-center transition-all peer-checked:border-primary peer-checked:bg-surface-high group-hover:bg-surface-high">
                    <Handshake className="w-10 h-10 text-on-surface/40 mb-4 group-hover:text-primary transition-colors" />
                    <div className="font-headline font-bold text-sm mb-1">Khi nhận hàng</div>
                    <div className="text-[10px] text-on-surface/40 uppercase font-bold">Thanh toán khi giao</div>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="bg-surface-low border-t-2 border-primary p-8 rounded-sm sticky top-32">
              <h3 className="font-headline font-bold text-xl mb-8 uppercase">Tóm tắt đơn hàng</h3>
              
              <div className="space-y-6 mb-8">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-surface-lowest rounded-sm overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1">
                      <div className="font-headline font-bold text-xs uppercase mb-1">{item.name}</div>
                      <div className="text-[10px] text-on-surface/40 uppercase font-bold">Số lượng: 1</div>
                    </div>
                    <div className="font-headline font-bold text-sm text-primary">{item.price.toLocaleString('vi-VN')}₫</div>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-on-surface/5 space-y-4 mb-8">
                <div className="flex justify-between text-xs">
                  <span className="text-on-surface/40 uppercase font-bold">Tạm tính</span>
                  <span>{subtotal.toLocaleString('vi-VN')}₫</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-on-surface/40 uppercase font-bold">Vận chuyển</span>
                  <span className="text-primary font-bold">MIỄN PHÍ</span>
                </div>
                <div className="flex justify-between items-end pt-4">
                  <span className="font-headline font-bold text-xs uppercase tracking-widest">Tổng cộng</span>
                  <span className="font-headline font-bold text-3xl text-primary">{subtotal.toLocaleString('vi-VN')}₫</span>
                </div>
              </div>

              <button className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary-container font-bold py-4 rounded-sm uppercase tracking-widest text-sm flex items-center justify-center gap-2 kinetic-glow transition-transform hover:scale-[1.02] active:scale-95">
                <Bolt className="w-4 h-4 fill-current" /> ĐẶT HÀNG NGAY
              </button>

              <div className="mt-6 text-center">
                <div className="flex items-center justify-center gap-2 text-[9px] font-bold uppercase tracking-widest text-on-surface/40">
                  <ShieldCheck className="w-3 h-3" /> Thanh toán an toàn • SSL 256-BIT
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
