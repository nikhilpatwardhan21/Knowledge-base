import React from 'react';
import { ChevronFirstIcon, ChevronLeftIcon, ChevronRightIcon, ChevronLastIcon, ChevronDownIcon } from '../../assets/icons';

const Pagination = ({ total, rowsPerPage = 10, currentPage = 1, totalPages = 1 }) => {
  return (
    <div className="flex items-center justify-between px-6 py-3 border-t border-gray-200 bg-white flex-shrink-0">
      <span className="text-sm text-gray-500">
        {total} row{total !== 1 ? 's' : ''}
      </span>

      <div className="flex items-center gap-5">
        {/* Rows per page */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Rows per page</span>
          <button className="flex items-center gap-1 border border-gray-200 rounded px-2 py-1 text-sm text-gray-700 hover:border-gray-300 transition-colors">
            <span>{rowsPerPage}</span>
            <ChevronDownIcon className="w-3 h-3 text-gray-400" />
          </button>
        </div>

        {/* Page info */}
        <span className="text-sm text-gray-500">
          page {currentPage} of {totalPages}
        </span>

        {/* Nav buttons */}
        <div className="flex items-center gap-1">
          {[
            { icon: ChevronFirstIcon },
            { icon: ChevronLeftIcon },
            { icon: ChevronRightIcon },
            { icon: ChevronLastIcon },
          ].map(({ icon: Icon }, i) => (
            <button
              key={i}
              className="w-7 h-7 flex items-center justify-center border border-gray-200 rounded text-gray-500 hover:border-gray-300 hover:bg-gray-50 transition-colors"
            >
              <Icon className="w-3.5 h-3.5" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pagination;
