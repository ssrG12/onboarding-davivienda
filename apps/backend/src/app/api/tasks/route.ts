/**
 * @openapi
 * /api/tasks:
 *   get:
 *     summary: Get all tasks
 *     responses:
 *       200:
 *         description: List of tasks
 *
 *   post:
 *     summary: Create a new task
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               text:
 *                 type: string
 *     responses:
 *       200:
 *         description: Created task
 */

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