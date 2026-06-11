import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import prisma from '../../../../lib/prisma';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2022-11-15' });

export async function POST(request: Request) {
  const buf = await request.arrayBuffer();
  const raw = Buffer.from(buf);
  const sig = request.headers.get('stripe-signature') || '';
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, webhookSecret);
  } catch (err: any) {
    console.error('Webhook signature verification failed.', err?.message || err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  try {
    switch (event.type) {
      case 'payment_intent.succeeded': {
        const pi = event.data.object as Stripe.PaymentIntent;
        const amount = (pi.amount_received ?? pi.amount ?? 0) / 100;

        await prisma.transaction.create({
          data: {
            type: 'STRIPE_PAYMENT',
            amount: Number(amount),
            meta: { paymentIntentId: pi.id, currency: pi.currency, status: pi.status },
          },
        });

        await prisma.actionLog.create({ data: { action: 'STRIPE_PAYMENT_SUCCEEDED', data: { id: pi.id, amount }, userId: undefined } });
        break;
      }

      case 'payment_intent.payment_failed': {
        const pi = event.data.object as Stripe.PaymentIntent;
        const amount = (pi.amount ?? 0) / 100;
        await prisma.actionLog.create({ data: { action: 'STRIPE_PAYMENT_FAILED', data: { id: pi.id, amount, last_error: pi.last_payment_error }, userId: undefined } });
        break;
      }

      default:
        // handle other event types as needed
        break;
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error('Error handling webhook event', err);
    return NextResponse.json({ error: 'Webhook handler error' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}
