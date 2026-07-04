import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Comment from '@/models/Comment';

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    await connectToDatabase();
    const deletedComment = await Comment.findByIdAndDelete(id);
    if (!deletedComment) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ message: 'Deleted successfully' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete comment' }, { status: 500 });
  }
}

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    await connectToDatabase();
    const body = await request.json();
    const updatedComment = await Comment.findByIdAndUpdate(id, body, { new: true });
    if (!updatedComment) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ data: updatedComment }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update comment' }, { status: 500 });
  }
}
