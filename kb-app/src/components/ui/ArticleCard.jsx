import React, { useState, useRef, useEffect } from 'react';
import { DotsVerticalIcon } from '../../assets/icons';

const ArticleCard = ({ title, description, createdOn }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 flex flex-col hover:shadow-sm transition-shadow">
      {/* Card Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-900 leading-snug flex-1 pr-2">
          {title}
        </h3>
        <div className="relative flex-shrink-0" ref={menuRef}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <DotsVerticalIcon className="w-4 h-4" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-7 bg-white border border-gray-200 rounded-lg shadow-lg z-10 py-1 w-28">
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                Edit
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors">
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-500 flex-1 leading-relaxed line-clamp-3">
        {description}
      </p>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-gray-100">
        <span className="text-xs text-gray-400">
          Created On:{' '}
          <span className="font-semibold text-gray-700">{createdOn}</span>
        </span>
      </div>
    </div>
  );
};

export default ArticleCard;
