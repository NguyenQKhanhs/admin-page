
import React from 'react';
import { MOCK_PRODUCTS } from '../constants';

const Products: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight">Quản lý sản phẩm</h2>
          <p className="text-[#929bc9]">Xem và cập nhật danh mục hàng hóa.</p>
        </div>
        <button className="px-5 py-2.5 bg-primary text-white rounded-lg font-bold shadow-lg shadow-primary/20 flex items-center gap-2 transition-all active:scale-95">
          <span className="material-symbols-outlined">add</span>
          Thêm sản phẩm
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#1e2337] p-5 rounded-xl border border-border-dark flex items-center justify-between">
          <div>
            <p className="text-[#929bc9] text-xs font-bold uppercase tracking-wider mb-1">Tổng sản phẩm</p>
            <h3 className="text-2xl font-bold text-white">1,248</h3>
          </div>
          <div className="size-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
            <span className="material-symbols-outlined">inventory_2</span>
          </div>
        </div>
        <div className="bg-[#1e2337] p-5 rounded-xl border border-border-dark flex items-center justify-between">
          <div>
            <p className="text-[#929bc9] text-xs font-bold uppercase tracking-wider mb-1">Sắp hết hàng</p>
            <h3 className="text-2xl font-bold text-white">12</h3>
          </div>
          <div className="size-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500">
            <span className="material-symbols-outlined">warning</span>
          </div>
        </div>
        <div className="bg-[#1e2337] p-5 rounded-xl border border-border-dark flex items-center justify-between">
          <div>
            <p className="text-[#929bc9] text-xs font-bold uppercase tracking-wider mb-1">Hết hàng</p>
            <h3 className="text-2xl font-bold text-white">5</h3>
          </div>
          <div className="size-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
            <span className="material-symbols-outlined">cancel</span>
          </div>
        </div>
      </div>

      <div className="bg-[#1e2337] rounded-xl border border-border-dark overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#232948] text-[#929bc9] text-xs uppercase font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4">Sản phẩm</th>
                <th className="px-6 py-4">Danh mục</th>
                <th className="px-6 py-4 text-right">Giá bán</th>
                <th className="px-6 py-4 text-center">Tồn kho</th>
                <th className="px-6 py-4 text-center">Trạng thái</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-dark text-sm">
              {MOCK_PRODUCTS.map(product => (
                <tr key={product.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={product.image} className="size-12 rounded-lg border border-white/10" alt={product.name} />
                      <div className="flex flex-col">
                        <span className="text-white font-bold">{product.name}</span>
                        <span className="text-[#5e6691] text-xs">{product.sku}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#929bc9] font-medium">{product.category}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex flex-col items-end">
                      <span className="text-white font-bold">{product.price}</span>
                      {product.originalPrice && <span className="text-xs text-[#5e6691] line-through">{product.originalPrice}</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center text-white font-bold">{product.stock}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      product.status === 'Còn hàng' 
                        ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                        : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1.5 hover:bg-white/10 rounded-md text-[#929bc9] hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl">edit</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Products;
