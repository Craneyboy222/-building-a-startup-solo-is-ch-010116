import Stripe from 'stripe';
import { Logger } from '../utils/logger';

const stripe = new Stripe('your-stripe-secret-key', { apiVersion: '2020-08-27' });

export class PaymentService {
  static async createPaymentIntent(amount: number, currency: string = 'usd') {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency
      });
      Logger.info('Payment intent created');
      return paymentIntent;
    } catch (error) {
      Logger.error('Error creating payment intent: ', error);
      throw new Error('Payment processing error');
    }
  }
}
