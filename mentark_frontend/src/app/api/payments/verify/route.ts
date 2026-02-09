/**
 * Verify Razorpay Payment API
 * 
 * Verifies payment signature and updates payment status
 */

import { NextRequest, NextResponse } from 'next/server';
import { verifyPaymentSignature } from '@/lib/razorpay/client';
import { logger } from '@/lib/utils/logger';
import { getServerUserId, createUserIdCookie } from '@/lib/utils/cookies';
import { rateLimitMiddleware, RATE_LIMITS } from '@/lib/middleware/rateLimit';
import { withLock } from '@/lib/redis/distributedLock';

export async function POST(req: NextRequest) {
  // Rate limiting: 20 requests per minute
  const rateLimitConfig = RATE_LIMITS['payments-verify'];
  const rateLimitResult = await rateLimitMiddleware(req, rateLimitConfig.limit, rateLimitConfig.windowSeconds, {
    endpoint: 'payments-verify',
    strategy: rateLimitConfig.strategy,
  });

  if (rateLimitResult) {
    return rateLimitResult;
  }

  try {
    const body = await req.json();
    const { orderId, paymentId, signature, userId: bodyUserId } = body;
    
    // Try to get user_id from cookie, then body
    let userId = await getServerUserId(req);
    if (!userId && bodyUserId) {
      userId = bodyUserId;
    }

    // Validate required fields
    if (!orderId || !paymentId || !signature) {
      return NextResponse.json(
        { error: 'orderId, paymentId, and signature are required' },
        { status: 400 }
      );
    }

    // Verify payment signature
    const isValid = verifyPaymentSignature(orderId, paymentId, signature);

    if (!isValid) {
      logger.warn('[payments/verify] Invalid payment signature', {
        orderId,
        paymentId,
      });
      
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid payment signature',
        },
        { status: 400 }
      );
    }

    logger.info('[payments/verify] Payment verified successfully', {
      orderId,
      paymentId,
      userId: userId || 'anonymous',
    });

    // TODO: Update payment status in database
    // TODO: Grant access to user (if applicable)
    // TODO: Send confirmation email (if applicable)

    const response = NextResponse.json({
      success: true,
      orderId,
      paymentId,
      message: 'Payment verified successfully',
    });

    // Set user_id cookie if we have one (for future requests)
    if (userId) {
      response.headers.append('Set-Cookie', createUserIdCookie(userId));
    }

    return response;
  } catch (error) {
    logger.error('[payments/verify] Error verifying payment', error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to verify payment',
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}
