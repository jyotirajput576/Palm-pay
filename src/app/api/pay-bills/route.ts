'use server';

import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';
import { verifyToken } from '../../../lib/jwt';
import { z } from 'zod';
import { parseAndValidate, zodErrorResponse } from '../../../lib/validation';

const PayBillsSchema = z.object({
  amount: z.preprocess((v) => Number(v), z.number().positive()),
  biller: z.string().min(1),
  account: z.string().min(1).optional(),
});

export async function POST(request: Request) {
  try {
    const { amount, biller, account } = await parseAndValidate(request, PayBillsSchema);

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
        type: 'PAY_BILLS',
        amount: Number(amount) || 0,
        meta: { biller, account },
      },
    });

    await prisma.actionLog.create({ data: { action: 'PAY_BILLS', data: { biller, account, amount }, userId: userId ?? undefined } });

    return NextResponse.json({ status: 'ok', transaction: tx });
  } catch (err: any) {
    const zResp = zodErrorResponse(err);
    if (zResp) return zResp;
    return NextResponse.json({ error: err?.message || String(err) }, { status: 500 });
  }
}
