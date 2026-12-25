import { Folder } from 'lucide-react';
import { useState } from 'react';
import { renameFolder } from '../api';

const FolderCard = ({ folder, onClick, onDelete, onRefresh }) => {
  const [isRenaming, setIsRenaming] = useState(false);
  const [newName, setNewName] = useState(folder.name);
  const [showMenu, setShowMenu] = useState(false);

  const handleRename = async () => {
    if (!newName.trim() || newName === folder.name) { setIsRenaming(false); return; }
    try {
      await renameFolder(folder.id, { new_name: newName });
      setIsRenaming(false);
      onRefresh();
    } catch { alert('Rename failed'); }
  };

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4 hover:shadow-lg hover:border-gray-200 dark:hover:border-gray-600 transition-all duration-200  cursor-pointer" onClick={onClick}>
      <div className="relative mb-3">
        <div className="w-10 h-10 bg-amber-50 dark:bg-amber-900/20 rounded-xl flex items-center justify-center text-4xl">
          <Folder size={25} />
        </div>
        <button onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
          className="absolute top-1 right-1 w-7 h-7 flex items-center justify-center rounded-lg bg-white/80 dark:bg-gray-800/80  opacity-0 group-hover:opacity-100 transition-opacity">
          <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
          </svg>
        </button>
        {showMenu && (
          <div className="absolute top-8 right-0 w-36 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-1 z-20 animate-scale-in" onClick={e => e.stopPropagation()}>
            <button onClick={() => { setNewName(folder.name); setIsRenaming(true); setShowMenu(false); }} className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
              Rename
            </button>
            <div className="border-t border-gray-100 dark:border-gray-700 my-1" />
            <button onClick={() => { onDelete(); setShowMenu(false); }} className="w-full text-left px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 flex items-center gap-2">
              Delete
            </button>
          </div>
        )}
      </div>

      {isRenaming ? (
        <div className="flex gap-1" onClick={e => e.stopPropagation()}>
          <input type="text" value={newName} onChange={e => setNewName(e.target.value)}
            className="flex-1 text-xs px-2 py-1.5 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
            autoFocus onKeyDown={e => { if (e.key === 'Enter') handleRename(); if (e.key === 'Escape') setIsRenaming(false); }} />
          <button onClick={handleRename} className="text-emerald-500 text-xs px-1">✓</button>
          <button onClick={() => setIsRenaming(false)} className="text-red-500 text-xs px-1">✕</button>
        </div>
      ) : (
        <p className="text-sm font-medium text-gray-900 dark:text-white truncate"
          onDoubleClick={(e) => { e.stopPropagation(); setNewName(folder.name); setIsRenaming(true); }}>
          {folder.name}
        </p>
      )}
      <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{new Date(folder.created_at).toLocaleDateString()}</p>
    </div>
  );
};

export default FolderCard;
