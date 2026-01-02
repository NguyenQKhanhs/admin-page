
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import StatCard from './StatCard';
import { REVENUE_DATA } from '../constants';

const DEVICE_DATA = [
  { name: 'Mobile', value: 75, color: '#1337ec' },
  { name: 'Desktop', value: 25, color: '#2d3452' },
];

const Overview: React.FC = () => {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-black text-white tracking-tight">Tổng quan</h2>
        <p className="text-[#929bc9] mt-1">Số liệu và hoạt động chính hôm nay.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Tổng doanh thu" value="2.5 tỷ" trend="15%" isTrendUp={true} icon="payments" colorClass="bg-blue-500" />
        <StatCard label="Người dùng mới" value="1.200" trend="5%" isTrendUp={true} icon="group_add" colorClass="bg-purple-500" />
        <StatCard label="Đơn hàng" value="850" trend="8%" isTrendUp={true} icon="shopping_cart" colorClass="bg-amber-500" />
        <StatCard label="Lượt truy cập" value="15.000" trend="2%" isTrendUp={false} icon="visibility" colorClass="bg-pink-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#1e2337] p-6 rounded-xl border border-border-dark flex flex-col min-h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-white">Doanh thu 30 ngày qua</h3>
              <p className="text-sm text-[#929bc9]">Hiệu suất bán hàng theo thời gian thực</p>
            </div>
            <select className="bg-[#232948] border-none text-white text-sm rounded-lg focus:ring-primary px-3 py-2 cursor-pointer">
              <option>Tháng này</option>
              <option>Quý này</option>
              <option>Năm nay</option>
            </select>
          </div>
          
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3452" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#929bc9', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#929bc9', fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: '#ffffff05' }}
                  contentStyle={{ backgroundColor: '#111422', border: '1px solid #2d3452', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {REVENUE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 5 ? '#1337ec' : '#1337ec44'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1e2337] p-6 rounded-xl border border-border-dark flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Thiết bị truy cập</h3>
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="relative size-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DEVICE_DATA}
                    innerRadius={65}
                    outerRadius={85}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {DEVICE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-4xl font-black text-white">75%</span>
                <span className="text-xs text-[#929bc9] font-medium uppercase tracking-widest">Mobile</span>
              </div>
            </div>
            
            <div className="w-full space-y-3 mt-8">
              {DEVICE_DATA.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm font-medium text-white">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
