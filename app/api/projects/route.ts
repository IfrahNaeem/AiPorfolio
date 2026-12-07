import { NextResponse } from 'next/server';
import { projects } from '@/data/projects';
export const dynamic = 'force-static';
export async function GET() { return NextResponse.json({ projects }, { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } }); }
