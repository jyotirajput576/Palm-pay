import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { z } from 'zod';
import { rateLimit } from '@/lib/rate-limit';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

// Input validation schema
const paymentIntentSchema = z.object({
  amount: z.number().min(0.01).max(10000), // $0.01 to $10,000
  currency: z.string().default('usd'),
  description: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.headers.get('x-forwarded-for') ||
               request.headers.get('x-real-ip') ||
               'anonymous';

    const { success } = await rateLimit.limit(ip);
    if (!success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    // Validate request body
    const body = await request.json();
    const validation = paymentIntentSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid payment amount or parameters' },
        { status: 400 }
      );
    }

    const { amount, currency = 'usd', description } = validation.data;

    // Create payment intent with enhanced security
    const paymentIntent = await stripe.paymentIntents.create({
      // Stripe expects the smallest currency unit (cents for USD, paise for INR)
      amount: Math.round(amount * 100),
      currency,
      description: description || 'Palm Pay Transaction',
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        ip_address: ip,
        user_agent: request.headers.get('user-agent') || 'unknown',
        timestamp: new Date().toISOString(),
      },
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });

  } catch (error) {
    console.error('Payment intent creation failed:', error);

    // Don't leak internal error details
    return NextResponse.json(
      { error: 'Payment processing temporarily unavailable. Please try again.' },
      { status: 500 }
    );
  }
}

// Only allow POST requests
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}