import { NextRequest, NextResponse } from 'next/server';

export function GET(req: NextRequest) {
  const token = req.cookies.get('access_token')?.value;
  return NextResponse.json({ token });
}
