import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/solid';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <nav aria-label="Pagination" className="flex justify-center items-center mt-4">
      <button
        onClick={handlePrevious}
        className="p-2"
        disabled={currentPage === 1}
        aria-label="Previous"
      >
        <ChevronLeftIcon className="h-5 w-5" />
      </button>
      <span className="mx-2">Page {currentPage} of {totalPages}</span>
      <button
        onClick={handleNext}
        className="p-2"
        disabled={currentPage === totalPages}
        aria-label="Next"
      >
        <ChevronRightIcon className="h-5 w-5" />
      </button>
    </nav>
  );
};

export default Pagination;
