'use server';

import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';
import { verifyToken } from '../../../lib/jwt';
import { z } from 'zod';
import { parseAndValidate, zodErrorResponse } from '../../../lib/validation';

const SendMoneySchema = z.object({
  amount: z.preprocess((v) => Number(v), z.number().positive()),
  to: z.string().min(1),
  note: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const { amount, to, note } = await parseAndValidate(request, SendMoneySchema);

    let userId: number | null = null;
    try {
      const auth = request.headers.get('authorization') || '';
      const token = auth.replace(/^Bearer\s+/i, '') || null;
      if (token) {
        const payload: any = verifyToken(token);
        userId = payload?.userId ?? null;
      }
    } catch (e) {
      // ignore invalid token
    }

    const tx = await prisma.transaction.create({
      data: {
        userId: userId ?? undefined,
        type: 'SEND_MONEY',
        amount: Number(amount) || 0,
        meta: { to, note },
      },
    });

    await prisma.actionLog.create({ data: { action: 'SEND_MONEY', data: { to, note, amount }, userId: userId ?? undefined } });

    return NextResponse.json({ status: 'ok', transaction: tx });
  } catch (err: any) {
    const zResp = zodErrorResponse(err);
    if (zResp) return zResp;
    return NextResponse.json({ error: err?.message || String(err) }, { status: 500 });
  }
}
