'use server';

import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma';
import bcrypt from 'bcryptjs';
import { signToken } from '../../../../lib/jwt';
import { z } from 'zod';
import { parseAndValidate, zodErrorResponse } from '../../../../lib/validation';

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const { email, password } = await parseAndValidate(request, LoginSchema);

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });

    const token = signToken({ userId: user.id, email: user.email });
    return NextResponse.json({ status: 'ok', token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (err: any) {
    const zResp = zodErrorResponse(err);
    if (zResp) return zResp;
    return NextResponse.json({ error: err?.message || String(err) }, { status: 500 });
  }
}
