
import React, { useState } from 'react';
import { MOCK_ORDERS } from '../constants';

const Orders: React.FC = () => {
  const [orders] = useState(MOCK_ORDERS);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight">Quản lý đơn hàng</h2>
          <p className="text-[#929bc9]">Theo dõi và xử lý đơn hàng của bạn.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg font-bold shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined">add</span>
          Tạo đơn mới
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-5 relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#929bc9]">search</span>
          <input type="text" className="w-full h-11 pl-10 bg-[#1e2337] border border-border-dark rounded-lg text-white text-sm placeholder-[#5e6691] focus:ring-primary" placeholder="Tìm kiếm đơn hàng..." />
        </div>
        <div className="md:col-span-3">
          <select className="w-full h-11 bg-[#1e2337] border border-border-dark rounded-lg text-white text-sm px-3 focus:ring-primary">
            <option>Tất cả trạng thái</option>
            <option>Đã thanh toán</option>
            <option>Chờ xử lý</option>
          </select>
        </div>
        <div className="md:col-span-4">
          <select className="w-full h-11 bg-[#1e2337] border border-border-dark rounded-lg text-white text-sm px-3 focus:ring-primary">
            <option>Tháng này (Tháng 10/2023)</option>
            <option>7 ngày qua</option>
            <option>Tất cả thời gian</option>
          </select>
        </div>
      </div>

      <div className="bg-[#1e2337] rounded-xl border border-border-dark overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#232948] text-[#929bc9] text-xs uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">Mã đơn</th>
                <th className="px-6 py-4">Khách hàng</th>
                <th className="px-6 py-4">Sản phẩm</th>
                <th className="px-6 py-4 text-right">Tổng tiền</th>
                <th className="px-6 py-4 text-center">Thanh toán</th>
                <th className="px-6 py-4 text-center">Trạng thái</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-dark text-sm">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="text-primary font-bold">{order.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white text-[10px] font-bold">
                        {order.customer.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-white font-medium">{order.customer}</span>
                        <span className="text-xs text-[#5e6691]">090***1234</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-white">{order.product}</td>
                  <td className="px-6 py-4 text-right font-bold text-white">{order.amount}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                      order.paymentStatus === 'Đã thanh toán' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                      order.status === 'Hoàn thành' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : order.status === 'Chờ xử lý'
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#929bc9] hover:text-white transition-colors">
                      <span className="material-symbols-outlined">more_vert</span>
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

export default Orders;
