import React from 'react';

export function Loader() {
  return <div className='spinner'>Loading...</div>;
}

export function ErrorMessage({ message }: { message: string }) {
  return <div className='error-message'>{message}</div>;
}

export function SuccessMessage({ message }: { message: string }) {
  return <div className='success-message'>{message}</div>;
}