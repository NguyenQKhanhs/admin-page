
import React from 'react';
import { MOCK_TASKS } from '../constants';

const Tasks: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight">Danh sách nhiệm vụ</h2>
          <p className="text-[#929bc9]">Quản lý tiến độ và phân công công việc.</p>
        </div>
        <button className="px-5 py-2.5 bg-primary text-white rounded-lg font-bold shadow-lg shadow-primary/20 flex items-center gap-2">
          <span className="material-symbols-outlined">add</span>
          Thêm nhiệm vụ mới
        </button>
      </div>

      <div className="bg-[#1e2337] rounded-xl border border-border-dark overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#232948] text-[#929bc9] text-xs uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Tên nhiệm vụ</th>
                <th className="px-6 py-4">Người thực hiện</th>
                <th className="px-6 py-4">Hạn chót</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4">Độ ưu tiên</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-dark text-sm">
              {MOCK_TASKS.map(task => (
                <tr key={task.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4 font-bold text-[#929bc9]">{task.id}</td>
                  <td className="px-6 py-4">
                    <span className="text-white font-semibold">{task.title}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <img src={task.assigneeAvatar} className="w-8 h-8 rounded-full border border-white/10" alt={task.assignee} />
                      <span className="text-white font-medium">{task.assignee}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#929bc9] font-medium">{task.dueDate}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded text-xs font-bold ring-1 ring-inset ${
                      task.status === 'Đang làm' 
                        ? 'bg-blue-500/10 text-blue-400 ring-blue-500/20' 
                        : task.status === 'Quá hạn'
                        ? 'bg-rose-500/10 text-rose-400 ring-rose-500/20'
                        : 'bg-amber-500/10 text-amber-400 ring-amber-500/20'
                    }`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <div className={`size-2 rounded-full ${task.priority === 'Cao' ? 'bg-rose-500 shadow-[0_0_8px_#ef4444]' : 'bg-amber-500'}`} />
                      <span className="text-white font-medium">{task.priority}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1.5 hover:bg-white/10 rounded-md text-[#929bc9] hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-[20px]">edit</span>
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

export default Tasks;
