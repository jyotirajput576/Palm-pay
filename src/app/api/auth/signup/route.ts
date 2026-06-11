'use server';

import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma';
import bcrypt from 'bcryptjs';
import { signToken } from '../../../../lib/jwt';
import { z } from 'zod';
import { parseAndValidate, zodErrorResponse } from '../../../../lib/validation';

const SignupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const { email, password, name } = await parseAndValidate(request, SignupSchema);

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return NextResponse.json({ error: 'User exists' }, { status: 409 });

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({ data: { email, password: hashed, name } });

    const token = signToken({ userId: user.id, email: user.email });
    return NextResponse.json({ status: 'ok', token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (err: any) {
    const zResp = zodErrorResponse(err);
    if (zResp) return zResp;
    return NextResponse.json({ error: err?.message || String(err) }, { status: 500 });
  }
}
