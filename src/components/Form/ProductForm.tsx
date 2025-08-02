import React from 'react';
import { useForm } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';

interface ProductFormData {
  productName: string;
  description: string;
  price: number;
  category: string;
}

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProductFormData>();

  const onSubmit = (data: ProductFormData) => {
    console.log('Product data submitted:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\