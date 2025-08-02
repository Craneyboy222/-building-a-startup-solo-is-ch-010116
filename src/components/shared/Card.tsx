import React from 'react';

interface CardProps {
  title: string;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, children }) => {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
};

export default Card;