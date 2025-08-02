import React from 'react';
import { useForm } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';

interface OrderFormData {
  orderId: string;
  customerName: string;
  email: string;
  product: string;
  quantity: number;
}

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OrderFormData>();

  const onSubmit = (data: OrderFormData) => {
    console.log('Order data submitted:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\