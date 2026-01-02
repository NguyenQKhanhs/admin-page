
import React from 'react';
import { View } from '../types';

interface HeaderProps {
  onMenuClick: () => void;
  activeView: View;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, activeView }) => {
  const getBreadcrumb = () => {
    switch (activeView) {
      case View.OVERVIEW: return 'Tổng quan';
      case View.AI_CHARACTERS: return 'Quản lý AI';
      case View.ORDERS: return 'Đơn hàng';
      case View.TASKS: return 'Nhiệm vụ';
      case View.PRODUCTS: return 'Sản phẩm';
      case View.GRADES: return 'Điểm số';
      default: return 'Dashboard';
    }
  };

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-border-dark bg-[#111422]/50 backdrop-blur-md sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button 
          className="lg:hidden text-white p-1 hover:bg-white/10 rounded-lg transition-colors"
          onClick={onMenuClick}
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        <div className="flex items-center gap-2 text-[#929bc9] text-sm">
          <span className="hover:text-primary transition-colors cursor-pointer">Trang chủ</span>
          <span className="material-symbols-outlined text-base">chevron_right</span>
          <span className="text-white font-medium">{getBreadcrumb()}</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden sm:flex items-center bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 w-64 focus-within:border-primary/50 transition-all">
          <span className="material-symbols-outlined text-[#929bc9] text-xl">search</span>
          <input 
            type="text" 
            placeholder="Tìm kiếm..."
            className="bg-transparent border-none text-sm w-full focus:ring-0 placeholder-[#5e6691] text-white"
          />
        </div>

        <div className="flex items-center gap-2">
          <button className="relative p-2 text-[#929bc9] hover:bg-white/5 hover:text-white rounded-lg transition-all group">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-[#111422] group-hover:scale-110 transition-transform"></span>
          </button>
          <button className="p-2 text-[#929bc9] hover:bg-white/5 hover:text-white rounded-lg transition-all">
            <span className="material-symbols-outlined">chat</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
