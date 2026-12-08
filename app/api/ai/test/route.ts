import { NextRequest, NextResponse } from 'next/server';
import { testGeminiConnection } from '@/lib/ai';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const result = await testGeminiConnection(body?.geminiApiKey);
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, hasKey: false, error: err?.message || 'Failed to test Gemini connection' },
      { status: 500 }
    );
  }
}
