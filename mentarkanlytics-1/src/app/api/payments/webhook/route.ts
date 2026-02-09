/**
 * Razorpay Webhook Handler
 * 
 * Handles webhook events from Razorpay (payment events, refunds, etc.)
 */

import { NextRequest, NextResponse } from 'next/server';
import { verifyWebhookSignature } from '@/lib/razorpay/client';
import { logger } from '@/lib/utils/logger';

export async function POST(req: NextRequest) {
  try {
    // Get raw body for signature verification
    const rawBody = await req.text();
    const signature = req.headers.get('x-razorpay-signature');

    if (!signature) {
      logger.warn('[payments/webhook] Missing webhook signature');
      return NextResponse.json(
        { error: 'Missing signature' },
        { status: 400 }
      );
    }

    // Verify webhook signature
    const isValid = verifyWebhookSignature(rawBody, signature);

    if (!isValid) {
      logger.warn('[payments/webhook] Invalid webhook signature');
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      );
    }

    // Parse webhook event
    const event = JSON.parse(rawBody);
    const { event: eventType, payload } = event;

    logger.info('[payments/webhook] Webhook event received', {
      eventType,
      entity: payload?.payment?.entity?.id || payload?.order?.entity?.id,
    });

    // Handle different event types
    switch (eventType) {
      case 'payment.authorized':
      case 'payment.captured':
        // Payment successful
        // TODO: Update payment status in database
        // TODO: Grant access to user
        // TODO: Send confirmation email
        logger.info('[payments/webhook] Payment successful', {
          paymentId: payload.payment.entity.id,
          orderId: payload.payment.entity.order_id,
        });
        break;

      case 'payment.failed':
        // Payment failed
        // TODO: Update payment status in database
        // TODO: Send failure notification
        logger.warn('[payments/webhook] Payment failed', {
          paymentId: payload.payment.entity.id,
          orderId: payload.payment.entity.order_id,
        });
        break;

      case 'order.paid':
        // Order paid
        // TODO: Update order status in database
        logger.info('[payments/webhook] Order paid', {
          orderId: payload.order.entity.id,
        });
        break;

      case 'refund.created':
      case 'refund.processed':
        // Refund processed
        // TODO: Update refund status in database
        // TODO: Revoke access if applicable
        logger.info('[payments/webhook] Refund processed', {
          refundId: payload.refund.entity.id,
          paymentId: payload.refund.entity.payment_id,
        });
        break;

      default:
        logger.info('[payments/webhook] Unhandled event type', { eventType });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    logger.error('[payments/webhook] Error processing webhook', error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process webhook',
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}
