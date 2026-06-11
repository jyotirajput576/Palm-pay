import { NextRequest, NextResponse } from 'next/server';

interface GameRecord {
  gameId: string;
  score: number;
  timestamp: string;
}

// simple in-memory store; will reset when server restarts
const records: GameRecord[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { gameId, score } = body as { gameId?: string; score?: number };

    if (!gameId || typeof score !== 'number') {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    const record: GameRecord = {
      gameId,
      score,
      timestamp: new Date().toISOString(),
    };
    records.push(record);

    // compute a simple reward to return (half the score)
    const reward = Math.floor(score / 2);
    return NextResponse.json({ reward });
  } catch (err) {
    console.error('games POST error', err);
    return NextResponse.json({ error: 'Failed to record score' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json(records);
}
