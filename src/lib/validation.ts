import { ZodSchema, ZodError } from 'zod';
import { NextResponse } from 'next/server';

export async function parseAndValidate<T>(request: Request, schema: ZodSchema<T>): Promise<T> {
  const body = await request.json();
  const result = schema.safeParse(body);
  if (!result.success) {
    throw result.error;
  }
  return result.data;
}

export function zodErrorResponse(err: unknown) {
  if (err instanceof ZodError) {
    return NextResponse.json({ error: 'validation_error', details: err.errors }, { status: 400 });
  }
  return null;
}
