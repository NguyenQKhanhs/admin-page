
import React from 'react';
import { StatCardProps } from '../types';

const StatCard: React.FC<StatCardProps> = ({ label, value, trend, isTrendUp, icon, colorClass }) => {
  return (
    <div className="bg-[#1e2337] p-6 rounded-xl border border-border-dark hover:border-primary/30 transition-all shadow-lg shadow-black/5 group">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-[#929bc9]">{label}</p>
        <div className={`p-2 rounded-lg ${colorClass} bg-opacity-10 group-hover:scale-110 transition-transform`}>
          <span className={`material-symbols-outlined text-xl ${colorClass.replace('bg-', 'text-')}`}>
            {icon}
          </span>
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <h3 className="text-2xl font-bold text-white tracking-tight">{value}</h3>
        {trend && (
          <span className={`text-xs font-semibold flex items-center px-2 py-0.5 rounded-full ${isTrendUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
            <span className="material-symbols-outlined text-sm mr-0.5">
              {isTrendUp ? 'trending_up' : 'trending_down'}
            </span>
            {trend}
          </span>
        )}
      </div>
      <p className="text-xs text-[#5e6691] mt-2">So với tháng trước</p>
    </div>
  );
};

export default StatCard;
