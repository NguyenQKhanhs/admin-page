
import React from 'react';
import { View } from '../types';

interface SidebarProps {
  activeView: View;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, isOpen, onClose }) => {
  const navItems = [
    { id: View.OVERVIEW, label: 'Tổng quan', icon: 'donut_large' },
    { id: View.AI_CHARACTERS, label: 'Quản lý AI', icon: 'smart_toy' },
    { id: View.TASKS, label: 'Nhiệm vụ', icon: 'task_alt' },
    { id: View.ORDERS, label: 'Đơn hàng', icon: 'receipt_long' },
    { id: View.PRODUCTS, label: 'Sản phẩm', icon: 'inventory_2' },
    { id: View.GRADES, label: 'Điểm số', icon: 'calculate' },
    { id: View.USERS, label: 'Người dùng', icon: 'group' },
  ];

  const handleNavClick = (view: View) => {
    window.location.hash = `#${view}`;
    onClose();
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 w-64 bg-[#111422] border-r border-border-dark flex flex-col z-50
        transition-transform duration-300 lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-16 flex items-center px-6 border-b border-border-dark">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-1.5 rounded-lg text-white">
              <span className="material-symbols-outlined text-2xl">grid_view</span>
            </div>
            <h1 className="text-lg font-bold text-white tracking-tight">AdminPro</h1>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group
                ${activeView === item.id 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'text-[#929bc9] hover:bg-white/5 hover:text-white'
                }
              `}
            >
              <span className={`material-symbols-outlined ${activeView === item.id ? 'filled' : ''}`}>
                {item.icon}
              </span>
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
          
          <div className="mt-auto pt-6 border-t border-border-dark">
            <button 
              onClick={() => handleNavClick(View.SETTINGS)}
              className={`
                flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-[#929bc9] hover:bg-white/5 hover:text-white transition-all
                ${activeView === View.SETTINGS ? 'bg-primary/10 text-primary' : ''}
              `}
            >
              <span className="material-symbols-outlined">settings</span>
              <span className="text-sm font-medium">Cài đặt</span>
            </button>
          </div>
        </div>

        <div className="p-4 border-t border-border-dark">
          <div className="flex items-center gap-3 px-2 py-3 bg-white/5 rounded-xl border border-white/5">
            <div 
              className="w-10 h-10 rounded-full bg-cover bg-center border border-primary/20"
              style={{ backgroundImage: `url('https://picsum.photos/seed/admin/100/100')` }}
            />
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold text-white truncate">Minh Anh</span>
              <span className="text-xs text-[#929bc9]">Quản trị viên</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
