'use server';

import { NextResponse } from 'next/server';
import prisma from '../../../../../src/lib/prisma';
import { verifyToken } from '../../../../../src/lib/jwt';

export async function GET(request: Request) {
  try {
    const auth = request.headers.get('authorization') || '';
    const token = auth.replace(/^Bearer\s+/i, '') || '';
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    let payload: any;
    try {
      payload = verifyToken(token);
    } catch (e) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    const adminEmail = process.env.ADMIN_EMAIL;
    if (!user || !adminEmail || user.email !== adminEmail) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const url = new URL(request.url);
    const limit = Math.min(Number(url.searchParams.get('limit') || '100'), 1000);
    const skip = Math.max(0, Number(url.searchParams.get('skip') || '0'));
    const action = url.searchParams.get('action') || undefined;

    const where: any = {};
    if (action) where.action = action;

    const [logs, count] = await Promise.all([
      prisma.actionLog.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        include: { user: true },
        skip,
        take: limit,
      }),
      prisma.actionLog.count({ where }),
    ]);

    return NextResponse.json({ status: 'ok', count, logs });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || String(err) }, { status: 500 });
  }
}
