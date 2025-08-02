import React from 'react';

interface ReviewProps {
  username: string;
  comment: string;
  rating: number; // Assume rating is from 1 to 5
}

const Review: React.FC<ReviewProps> = ({ username, comment, rating }) => {
  return (
    <div className="p-4 border rounded-md shadow-md">
      <div className="flex items-center mb-2">
        <span className="font-bold mr-2">{username}</span>
        <span className="text-yellow-500">{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</span>
      </div>
      <p>{comment}</p>
    </div>
  );
};

export default Review;