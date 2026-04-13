import { NextResponse } from 'next/server';
import { getTasks, addTask } from '../../../application/task.service';

export async function GET() {
  const tasks = getTasks();
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  const body = await req.json();

  const task = addTask(body.text);

  return NextResponse.json(task);
}