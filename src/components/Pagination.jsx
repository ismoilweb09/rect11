import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center items-center gap-2 my-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-10 h-10 border-2 border-orange-400 text-orange-500 rounded-full flex items-center justify-center hover:bg-orange-100 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        ⬅
      </button>
      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
            number === currentPage
              ? 'bg-orange-500 text-white'
              : 'border-2 border-gray-200 text-black hover:bg-orange-100'
          }`}
        >
          {number.toString().padStart(2, '0')}
        </button>
      ))}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-10 h-10 border-2 border-orange-400 text-orange-500 rounded-full flex items-center justify-center hover:bg-orange-100 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        ▶
      </button>
    </div>
  );
};

export default Pagination;
