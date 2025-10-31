import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST() {
  revalidateTag('profile');
  return NextResponse.json({ revalidated: true });
}
