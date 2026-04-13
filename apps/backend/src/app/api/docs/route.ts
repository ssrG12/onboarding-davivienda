import { NextResponse } from 'next/server';
import { specs } from '../../../infrastructure/swagger';

export async function GET() {
  return NextResponse.json(specs);
}