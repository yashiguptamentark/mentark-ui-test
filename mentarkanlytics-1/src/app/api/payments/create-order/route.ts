/**
 * Create Razorpay Order API
 * 
 * Creates a new order in Razorpay and returns order details to frontend
 */

import { NextRequest, NextResponse } from 'next/server';
import { getRazorpayInstance } from '@/lib/razorpay/client';
import { logger } from '@/lib/utils/logger';
import { getServerUserId, createUserIdCookie } from '@/lib/utils/cookies';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';

export async function POST(req: NextRequest) {
  // Rate limiting: 10 requests per minute (prevent abuse)
  const rateLimitConfig = RATE_LIMITS['payments'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'payments',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  try {
    const body = await req.json();
    const { amount, currency = 'INR', receipt, notes, userId: bodyUserId } = body;
    
    // Try to get user_id from cookie, then body, then create anonymous session
    let userId = await getServerUserId(req);
    if (!userId && bodyUserId) {
      userId = bodyUserId;
    }

    // Validate required fields
    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'Amount is required and must be greater than 0' },
        { status: 400 }
      );
    }

    // Convert amount to paise (Razorpay expects amount in smallest currency unit)
    const amountInPaise = Math.round(amount * 100);

    // Create order in Razorpay
    const razorpay = getRazorpayInstance();
    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: currency,
      receipt: receipt || `receipt_${Date.now()}`,
      notes: notes || {},
    });

    logger.info('[payments/create-order] Order created successfully', {
      orderId: order.id,
      amount: amountInPaise,
      userId: userId || 'anonymous',
    });

    const response = NextResponse.json({
      success: true,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt,
        status: order.status,
      },
    });

    // Set user_id cookie if we have one (for future requests)
    if (userId) {
      response.headers.append('Set-Cookie', createUserIdCookie(userId));
    }

    return response;
  } catch (error) {
    logger.error('[payments/create-order] Error creating order', error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create order',
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}
