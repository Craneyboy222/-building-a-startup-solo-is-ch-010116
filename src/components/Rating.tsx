import React from 'react';

interface RatingProps {
  rating: number;
  maxRating: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ rating, maxRating, onRate }) => {
  return (
    <div className="flex">
      {[...Array(maxRating)].map((_, index) => (
        <svg
          key={index}
          onClick={() => onRate(index + 1)}
          className={`h-6 w-6 cursor-pointer ${index < rating ? 'text-yellow-500' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-label={`Rate ${index + 1} out of ${maxRating}`}
        >
          <path d="M12 .587l3.668 7.455L24 9.748l-6 5.847L19.335 24 12 20.202 4.665 24 6 15.595 0 9.748l8.332-1.706L12 .587z" />
        </svg>
      ))}
    </div>
  );
};

export default Rating;