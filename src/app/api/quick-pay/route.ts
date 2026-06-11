'use server';

import { NextResponse } from 'next/server';

type Body = {
  action?: string;
  name?: string;
  data?: any;
};

const inMemoryLog: Array<any> = [];

export async function POST(request: Request) {
  try {
    const body: Body = await request.json();
    const { action, name, data } = body;

    const entry = { action, name, data, time: new Date().toISOString() };
    inMemoryLog.push(entry);

    switch (action) {
      case '1':
        return NextResponse.json({ status: 'ok', message: `${name} initiated: transfer scheduled.`, entry });
      case '2':
        return NextResponse.json({ status: 'ok', message: `${name} initiated: bill payment scheduled.`, entry });
      case '3':
        return NextResponse.json({ status: 'ok', message: `${name} initiated: insurance purchase started.`, entry });
      case '4':
        return NextResponse.json({ status: 'ok', message: `${name} initiated: service booking in progress.`, entry });
      default:
        return NextResponse.json({ status: 'error', message: 'Unknown action' }, { status: 400 });
    }
  } catch (err: any) {
    return NextResponse.json({ status: 'error', message: err?.message || String(err) }, { status: 500 });
  }
}

export async function GET() {
  // Expose recent mock logs for quick debugging in development
  return NextResponse.json({ status: 'ok', recent: inMemoryLog.slice(-20) });
}
