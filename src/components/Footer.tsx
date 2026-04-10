import React from 'react';
import { Link } from 'react-router-dom';
import { Rss, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-surface-lowest border-t border-on-surface/5 py-16 px-6">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <h5 className="font-headline font-black text-xl mb-6 uppercase">Xuân Hòa PC</h5>
            <p className="text-sm text-on-surface/50 leading-relaxed max-w-xs">
              Máy tính hiệu năng cao cho người dùng chuyên nghiệp. Nơi kỹ thuật chính xác gặp gỡ vẻ đẹp thẩm mỹ hoàn hảo.
            </p>
          </div>

          <div>
            <h6 className="font-headline font-bold text-[11px] uppercase tracking-[0.2em] text-primary mb-6">
              TÀI NGUYÊN
            </h6>
            <ul className="space-y-3">
              <li><Link to="#" className="text-sm text-on-surface/50 hover:text-primary transition-colors">Chính sách bảo mật</Link></li>
              <li><Link to="#" className="text-sm text-on-surface/50 hover:text-primary transition-colors">Điều khoản dịch vụ</Link></li>
            </ul>
          </div>

          <div>
            <h6 className="font-headline font-bold text-[11px] uppercase tracking-[0.2em] text-primary mb-6">
              HỖ TRỢ
            </h6>
            <ul className="space-y-3">
              <li><Link to="#" className="text-sm text-on-surface/50 hover:text-primary transition-colors">Thông tin giao hàng</Link></li>
              <li><Link to="#" className="text-sm text-on-surface/50 hover:text-primary transition-colors">Chính sách đổi trả</Link></li>
            </ul>
          </div>

          <div>
            <h6 className="font-headline font-bold text-[11px] uppercase tracking-[0.2em] text-primary mb-6">
              KẾT NỐI
            </h6>
            <ul className="space-y-4">
              <li><Link to="#" className="text-sm text-on-surface/50 hover:text-primary transition-colors">Chương trình đối tác</Link></li>
              <li className="flex gap-4">
                <Link to="#" className="text-on-surface/50 hover:text-primary transition-colors"><Rss className="w-5 h-5" /></Link>
                <Link to="#" className="text-on-surface/50 hover:text-primary transition-colors"><Mail className="w-5 h-5" /></Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-on-surface/5 text-center">
          <p className="text-[10px] text-on-surface/30 uppercase tracking-[0.4em]">
            © 2024 XUÂN HÒA PC. ĐƯỢC THIẾT KẾ CHO HIỆU NĂNG.
          </p>
        </div>
      </div>
    </footer>
  );
};
