/**
 * Razorpay Client Utility
 * 
 * Initializes and exports Razorpay instance for server-side operations
 */

import Razorpay from 'razorpay';
import { env } from '../utils/env';
import { logger } from '../utils/logger';

let razorpayInstance: Razorpay | null = null;

/**
 * Get Razorpay instance (singleton pattern)
 */
export function getRazorpayInstance(): Razorpay {
  if (razorpayInstance) {
    return razorpayInstance;
  }

  const keyId = env.razorpayKeyId();
  const keySecret = env.razorpayKeySecret();

  if (!keyId || !keySecret) {
    throw new Error('Razorpay keys are not configured. Please set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in environment variables.');
  }

  razorpayInstance = new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });

  return razorpayInstance;
}

/**
 * Verify Razorpay payment signature
 */
export function verifyPaymentSignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  const crypto = require('crypto');
  const keySecret = env.razorpayKeySecret();

  if (!keySecret) {
    throw new Error('RAZORPAY_KEY_SECRET is not configured');
  }

  const generatedSignature = crypto
    .createHmac('sha256', keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  return generatedSignature === signature;
}

/**
 * Verify Razorpay webhook signature
 */
export function verifyWebhookSignature(
  payload: string,
  signature: string
): boolean {
  const crypto = require('crypto');
  const webhookSecret = env.razorpayWebhookSecret();

  if (!webhookSecret) {
    // If webhook secret is not set, skip verification (not recommended for production)
    console.warn('RAZORPAY_WEBHOOK_SECRET is not set. Webhook signature verification skipped.');
    return true;
  }

  const generatedSignature = crypto
    .createHmac('sha256', webhookSecret)
    .update(payload)
    .digest('hex');

  return generatedSignature === signature;
}
