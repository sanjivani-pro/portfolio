import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Comment from '@/models/Comment';

export async function GET() {
  try {
    await connectToDatabase();
    const comments = await Comment.find({}).sort({ created_at: -1 });
    return NextResponse.json({ data: comments }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch comments' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const newComment = await Comment.create(body);
    return NextResponse.json({ data: newComment }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create comment' }, { status: 500 });
  }
}
