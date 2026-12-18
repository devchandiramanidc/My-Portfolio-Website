import React from 'react';
import { FileArchive, Trash2 } from 'lucide-react';

export default function RecycleBinApp({ darkMode }) {
  const borderCls = darkMode ? 'border-white/10' : 'border-gray-200';
  const mutedText = darkMode ? 'text-gray-400' : 'text-gray-500';

  const items = [
    { name: 'old_portfolio_v1_final_FINAL.zip', size: '14.2 MB', deleted: '2025-11-04' },
    { name: 'jquery_spaghetti_backup.js', size: '428 KB', deleted: '2025-08-19' },
    { name: 'todo_learn_php_never_used.txt', size: '2 KB', deleted: '2024-12-01' },
  ];

  return (
    <div className="h-full flex flex-col text-xs">
      <div className={`px-4 py-2 border-b ${borderCls} flex items-center gap-2 ${mutedText}`}>
        <Trash2 className="w-4 h-4" />
        <span>Recycle Bin — {items.length} items</span>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className={`border-b ${borderCls} ${mutedText}`}>
              <th className="py-2 px-2 font-medium">Name</th>
              <th className="py-2 px-2 font-medium">Date Deleted</th>
              <th className="py-2 px-2 font-medium">Size</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.name} className={`border-b ${borderCls} hover:bg-white/5`}>
                <td className="py-2.5 px-2 flex items-center gap-2">
                  <FileArchive className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{item.name}</span>
                </td>
                <td className={`py-2.5 px-2 ${mutedText}`}>{item.deleted}</td>
                <td className={`py-2.5 px-2 ${mutedText}`}>{item.size}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
