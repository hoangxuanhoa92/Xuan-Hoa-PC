import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '@/src/constants';

export const Cart = () => {
  const cartItems = PRODUCTS.slice(0, 3);
  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
  
  return (
    <div className="py-12 px-6">
      <div className="max-w-screen-2xl mx-auto">
        <div className="mb-12">
          <h1 className="font-headline font-bold text-5xl inline-block align-middle mr-4">GIỎ HÀNG</h1>
          <span className="text-primary/50 text-[11px] font-bold uppercase tracking-[0.3em] align-middle">
            Giỏ hàng / 03 Sản phẩm
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* List */}
          <div className="lg:col-span-8">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-[10px] font-bold uppercase tracking-widest text-on-surface/40 border-b border-on-surface/10">
                    <th className="pb-6">Sản phẩm</th>
                    <th className="pb-6 text-center">Số lượng</th>
                    <th className="pb-6 text-right">Giá</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-on-surface/5">
                  {cartItems.map((item) => (
                    <tr key={item.id}>
                      <td className="py-8">
                        <div className="flex gap-6">
                          <div className="w-24 h-24 bg-surface-lowest p-2 rounded-sm flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <span className="text-primary text-[10px] font-bold uppercase tracking-widest block mb-1">
                              {item.category}
                            </span>
                            <h5 className="font-headline font-bold text-lg mb-1">{item.name}</h5>
                            <p className="text-xs text-on-surface/40 mb-3 line-clamp-1">{item.description}</p>
                            <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-on-surface/40 hover:text-primary-container transition-colors">
                              <Trash2 className="w-3 h-3" /> XÓA
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="py-8">
                        <div className="flex items-center justify-center">
                          <div className="flex items-center bg-surface-lowest border border-on-surface/10 rounded-sm">
                            <button className="p-2 hover:text-primary transition-colors"><Minus className="w-3 h-3" /></button>
                            <span className="px-4 font-bold text-sm">1</span>
                            <button className="p-2 hover:text-primary transition-colors"><Plus className="w-3 h-3" /></button>
                          </div>
                        </div>
                      </td>
                      <td className="py-8 text-right">
                        <span className="font-headline font-bold text-xl text-primary">
                          {item.price.toLocaleString('vi-VN')}₫
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="bg-surface-high p-8 rounded-sm mb-6">
              <h2 className="font-headline font-bold text-xl mb-8 uppercase">TÓM TẮT ĐƠN HÀNG</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface/60 uppercase tracking-wide">Tạm tính</span>
                  <span className="font-bold">{subtotal.toLocaleString('vi-VN')}₫</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface/60 uppercase tracking-wide">Vận chuyển</span>
                  <span className="text-primary font-bold">MIỄN PHÍ</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface/60 uppercase tracking-wide">Thuế ước tính</span>
                  <span className="font-bold">0₫</span>
                </div>
              </div>

              <div className="h-px bg-on-surface/5 mb-8" />

              <div className="flex justify-between items-end mb-8">
                <span className="font-headline font-bold text-lg">TỔNG CỘNG</span>
                <span className="font-headline font-bold text-3xl text-primary">{subtotal.toLocaleString('vi-VN')}₫</span>
              </div>

              <Link to="/checkout" className="block w-full bg-gradient-to-br from-primary to-primary-container text-on-primary-container font-bold py-4 rounded-sm uppercase tracking-widest text-sm text-center kinetic-glow transition-transform hover:scale-[1.02] active:scale-95">
                TIẾN HÀNH THANH TOÁN
              </Link>

              <div className="mt-8">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface/40 block mb-2">Nhập mã giảm giá</label>
                <div className="flex gap-2">
                  <input type="text" placeholder="NHẬP MÃ TẠI ĐÂY" className="flex-1 bg-surface-lowest border-none rounded-sm py-2 px-4 text-xs focus:ring-1 focus:ring-primary" />
                  <button className="bg-surface-highest text-[10px] font-bold uppercase px-4 rounded-sm hover:bg-on-surface/10 transition-colors">ÁP DỤNG</button>
                </div>
              </div>
            </div>

            <div className="bg-surface-low p-6 rounded-sm flex items-center gap-4">
              <ShieldCheck className="w-10 h-10 text-primary flex-shrink-0" />
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Bảo vệ tối ưu</h4>
                <p className="text-[10px] text-on-surface/40 leading-relaxed">Giao dịch an toàn với mã hóa 256-bit. Bảo hành 30 ngày cho người lắp ráp.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
