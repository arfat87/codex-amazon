import { stripe } from '../config/stripe.js';

export const createPaymentIntent = async ({ amount, currency = 'inr', metadata = {} }) => {
  if (!stripe) {
    return {
      id: `pi_dev_${Date.now()}`,
      client_secret: `pi_dev_${Date.now()}_secret_dev`,
      amount,
      currency,
      status: 'requires_confirmation',
      metadata,
      provider: 'dev'
    };
  }
  return stripe.paymentIntents.create({
    amount: Math.round(amount * 100),
    currency,
    automatic_payment_methods: { enabled: true },
    metadata
  });
};

export const refundPayment = async ({ paymentIntentId, amount }) => {
  if (!stripe) return { id: `re_dev_${Date.now()}`, payment_intent: paymentIntentId, amount, status: 'succeeded', provider: 'dev' };
  return stripe.refunds.create({ payment_intent: paymentIntentId, amount: amount ? Math.round(amount * 100) : undefined });
};
