
import React from 'react';
import { MOCK_SCORES } from '../constants';

const Grades: React.FC = () => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight">Quản lý điểm số</h2>
          <p className="text-[#929bc9]">Thiết lập quy tắc tính điểm và bảng điểm sinh viên.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-lg flex items-center gap-2 text-sm font-bold transition-all">
            <span className="material-symbols-outlined">file_download</span>
            Xuất báo cáo
          </button>
          <button className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg flex items-center gap-2 text-sm font-bold shadow-lg shadow-primary/25 transition-all">
            <span className="material-symbols-outlined">save</span>
            Lưu thay đổi
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 px-1">
          <span className="material-symbols-outlined text-primary">tune</span>
          <h3 className="text-lg font-bold text-white">Cấu hình chung</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#1e2337] border border-border-dark rounded-xl p-5">
            <label className="block text-sm font-medium text-[#929bc9] mb-2">Điểm chuẩn đạt môn</label>
            <div className="flex items-center">
              <input type="number" defaultValue="5.0" className="w-full bg-[#111422] border border-border-dark text-white text-lg font-bold rounded-lg focus:ring-primary p-2.5" />
              <span className="ml-2 text-sm text-[#929bc9] font-medium">/10</span>
            </div>
          </div>
          <div className="bg-[#1e2337] border border-border-dark rounded-xl p-5">
            <label className="block text-sm font-medium text-[#929bc9] mb-2">Hệ số quá trình (%)</label>
            <div className="flex items-center">
              <input type="number" defaultValue="40" className="w-full bg-[#111422] border border-border-dark text-white text-lg font-bold rounded-lg focus:ring-primary p-2.5" />
              <span className="ml-2 text-sm text-[#929bc9] font-medium">%</span>
            </div>
          </div>
          <div className="bg-[#1e2337] border border-border-dark rounded-xl p-5">
            <label className="block text-sm font-medium text-[#929bc9] mb-2">Hệ số thi cuối kỳ (%)</label>
            <div className="flex items-center">
              <input type="number" defaultValue="60" className="w-full bg-[#111422] border border-border-dark text-white text-lg font-bold rounded-lg focus:ring-primary p-2.5" />
              <span className="ml-2 text-sm text-[#929bc9] font-medium">%</span>
            </div>
          </div>
          <div className="bg-[#1e2337] border border-border-dark rounded-xl p-5 flex flex-col justify-center">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-white">Điểm thưởng</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-[#111422] rounded-full peer peer-checked:bg-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center px-1">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">table_chart</span>
            <h3 className="text-lg font-bold text-white">Danh sách điểm sinh viên</h3>
          </div>
          <div className="flex gap-2">
            <select className="bg-[#1e2337] border-border-dark text-white text-sm rounded-lg focus:ring-primary">
              <option>Tất cả các lớp</option>
            </select>
            <select className="bg-[#1e2337] border-border-dark text-white text-sm rounded-lg focus:ring-primary">
              <option>Trạng thái</option>
            </select>
          </div>
        </div>
        <div className="bg-[#1e2337] border border-border-dark rounded-xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#232948] text-[#929bc9] text-xs uppercase font-bold tracking-wider">
                <tr>
                  <th className="px-6 py-4">Mã SV</th>
                  <th className="px-6 py-4">Họ tên sinh viên</th>
                  <th className="px-6 py-4 text-center">Quá trình (40%)</th>
                  <th className="px-6 py-4 text-center">Cuối kỳ (60%)</th>
                  <th className="px-6 py-4 text-center">Tổng kết</th>
                  <th className="px-6 py-4 text-center">Trạng thái</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-dark text-sm">
                {MOCK_SCORES.map(score => (
                  <tr key={score.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4 text-white font-bold">{score.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={score.avatar} className="w-8 h-8 rounded-full" alt={score.name} />
                        <span className="text-white font-semibold">{score.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-white">{score.processScore.toFixed(1)}</td>
                    <td className="px-6 py-4 text-center text-white">{score.finalScore.toFixed(1)}</td>
                    <td className="px-6 py-4 text-center text-white font-black">{score.totalScore.toFixed(1)}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        score.status === 'Đạt' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}>
                        {score.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-[#929bc9] hover:text-white transition-colors">
                        <span className="material-symbols-outlined">edit</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Grades;
