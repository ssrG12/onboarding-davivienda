import { NextResponse } from 'next/server';
import { getTasks, addTask } from '../../../application/task.service';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function GET() {
  return NextResponse.json(getTasks(), {
    headers: corsHeaders,
  });
}

export async function POST(req: Request) {
  const body = await req.json();
  const task = addTask(body.text);

  return NextResponse.json(task, {
    headers: corsHeaders,
  });
}