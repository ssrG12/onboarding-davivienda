import { NextResponse } from 'next/server';
import { deleteTask } from '../../../../application/task.service';

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);

  deleteTask(id);

  return NextResponse.json({ success: true });
}