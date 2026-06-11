'use server';

import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';
import { verifyToken } from '../../../lib/jwt';
import { z } from 'zod';
import { parseAndValidate, zodErrorResponse } from '../../../lib/validation';

const BookServiceSchema = z.object({
  serviceType: z.string().min(1),
  scheduledAt: z.string().optional(),
  details: z.any().optional(),
  amount: z.preprocess((v) => Number(v), z.number().nonnegative()).optional(),
});

export async function POST(request: Request) {
  try {
    const { serviceType, scheduledAt, details, amount } = await parseAndValidate(request, BookServiceSchema);

    let userId: number | null = null;
    try {
      const auth = request.headers.get('authorization') || '';
      const token = auth.replace(/^Bearer\s+/i, '') || null;
      if (token) {
        const payload: any = verifyToken(token);
        userId = payload?.userId ?? null;
      }
    } catch (e) {}

    const tx = await prisma.transaction.create({
      data: {
        userId: userId ?? undefined,
        type: 'BOOK_SERVICE',
        amount: Number(amount) || 0,
        meta: { serviceType, scheduledAt, details },
      },
    });

    await prisma.actionLog.create({ data: { action: 'BOOK_SERVICE', data: { serviceType, scheduledAt, details, amount }, userId: userId ?? undefined } });

    return NextResponse.json({ status: 'ok', transaction: tx });
  } catch (err: any) {
    const zResp = zodErrorResponse(err);
    if (zResp) return zResp;
    return NextResponse.json({ error: err?.message || String(err) }, { status: 500 });
  }
}
