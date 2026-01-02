
import React, { useState } from 'react';
import { MOCK_AI_CHARACTERS } from '../constants';
import { AICharacter } from '../types';

const AICharacters: React.FC = () => {
  const [characters] = useState<AICharacter[]>(MOCK_AI_CHARACTERS);
  const [search, setSearch] = useState('');

  const filtered = characters.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-black text-white tracking-tight">Quản lý Nhân vật AI</h2>
        <p className="text-[#929bc9]">Tạo, chỉnh sửa và cấu hình các trợ lý ảo thông minh.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#1e2337] p-5 rounded-xl border border-border-dark">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[#929bc9] text-sm font-medium">Tổng số nhân vật</span>
            <span className="material-symbols-outlined text-primary">groups</span>
          </div>
          <span className="text-3xl font-bold text-white">24</span>
        </div>
        <div className="bg-[#1e2337] p-5 rounded-xl border border-border-dark">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[#929bc9] text-sm font-medium">Đang hoạt động</span>
            <span className="material-symbols-outlined text-emerald-500">check_circle</span>
          </div>
          <span className="text-3xl font-bold text-white">20</span>
        </div>
        <div className="bg-[#1e2337] p-5 rounded-xl border border-border-dark">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[#929bc9] text-sm font-medium">Bản nháp</span>
            <span className="material-symbols-outlined text-amber-500">edit_note</span>
          </div>
          <span className="text-3xl font-bold text-white">4</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-[#1e2337] p-4 rounded-xl border border-border-dark">
            <div className="relative w-full sm:max-w-md group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#929bc9] group-focus-within:text-primary">search</span>
              <input 
                type="text" 
                placeholder="Tìm kiếm..."
                className="w-full bg-[#232948] border-none rounded-lg py-2.5 pl-10 text-sm text-white focus:ring-2 focus:ring-primary/50"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-[#232948] hover:bg-[#2d355c] text-white rounded-lg text-sm font-medium transition-colors">
                <span className="material-symbols-outlined text-sm">filter_list</span>
                Lọc
              </button>
              <select className="flex-1 sm:flex-none bg-[#232948] text-white text-sm rounded-lg border-none focus:ring-primary py-2.5">
                <option>Tất cả trạng thái</option>
                <option>Active</option>
                <option>Draft</option>
              </select>
            </div>
          </div>

          <div className="bg-[#1e2337] rounded-xl border border-border-dark overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#232948] text-[#929bc9] text-xs uppercase font-semibold">
                  <tr>
                    <th className="px-6 py-4">Nhân vật</th>
                    <th className="px-6 py-4">Model</th>
                    <th className="px-6 py-4">Trạng thái</th>
                    <th className="px-6 py-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-dark">
                  {filtered.map(char => (
                    <tr key={char.id} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={char.avatar} className="h-10 w-10 rounded-full object-cover border border-white/10" alt={char.name} />
                          <div>
                            <p className="text-white font-semibold text-sm">{char.name}</p>
                            <p className="text-[#929bc9] text-xs max-w-[200px] truncate">{char.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 rounded text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                          {char.model}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className={`h-2 w-2 rounded-full ${char.status === 'Active' ? 'bg-emerald-500 shadow-[0_0_8px_#10b98166]' : 'bg-[#5e6691]'}`} />
                          <span className="text-white text-sm font-medium">{char.status}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1.5 hover:bg-white/10 rounded-md text-[#929bc9] hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-[20px]">edit</span>
                          </button>
                          <button className="p-1.5 hover:bg-red-500/10 rounded-md text-red-400 hover:text-red-300 transition-colors">
                            <span className="material-symbols-outlined text-[20px]">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 bg-white/5 border-t border-border-dark flex justify-between items-center text-sm text-[#929bc9]">
              <span>Hiển thị 1-{filtered.length} trên {characters.length}</span>
              <div className="flex gap-2">
                <button className="px-3 py-1 rounded bg-[#232948] hover:text-white disabled:opacity-50">Trước</button>
                <button className="px-3 py-1 rounded bg-primary text-white">1</button>
                <button className="px-3 py-1 rounded bg-[#232948] hover:text-white">Sau</button>
              </div>
            </div>
          </div>
        </div>

        <div className="xl:col-span-4 bg-[#1e2337] rounded-xl border border-border-dark shadow-xl sticky top-24">
          <div className="p-6 border-b border-border-dark flex justify-between items-center">
            <h3 className="text-white font-bold">Thêm nhân vật mới</h3>
            <button className="text-[#929bc9] hover:text-white">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <div className="p-6 space-y-5">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-[#232948] border-2 border-dashed border-[#929bc9]/30 flex items-center justify-center cursor-pointer hover:border-primary transition-all">
                <span className="material-symbols-outlined text-[#929bc9]">add_a_photo</span>
              </div>
              <div>
                <span className="block text-white text-sm font-medium">Ảnh đại diện</span>
                <span className="text-[#929bc9] text-xs">JPG, PNG tối đa 2MB</span>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#929bc9] mb-1.5">Tên nhân vật</label>
                <input type="text" className="w-full bg-[#232948] border-none rounded-lg text-white text-sm placeholder-[#5e6691] focus:ring-primary" placeholder="Ví dụ: English Tutor" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#929bc9] mb-1.5">Model Base</label>
                  <select className="w-full bg-[#232948] border-none rounded-lg text-white text-sm focus:ring-primary">
                    <option>GPT-4</option>
                    <option>Claude 3</option>
                    <option>Gemini Pro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#929bc9] mb-1.5">Độ sáng tạo</label>
                  <div className="flex items-center gap-2 pt-2">
                    <input type="range" className="w-full accent-primary h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
                    <span className="text-white text-xs">0.7</span>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#929bc9] mb-1.5">System Prompt</label>
                <textarea className="w-full bg-[#232948] border-none rounded-lg text-white text-sm placeholder-[#5e6691] focus:ring-primary min-h-[120px]" placeholder="Nhập hướng dẫn cho AI..."></textarea>
              </div>
            </div>
            <button className="w-full py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-lg transition-all shadow-lg shadow-primary/25">
              Tạo nhân vật
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AICharacters;
