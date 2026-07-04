import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import TechStack from '@/models/TechStack';

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    await connectToDatabase();
    const deletedTech = await TechStack.findByIdAndDelete(id);
    if (!deletedTech) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ message: 'Deleted successfully' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete tech stack entry' }, { status: 500 });
  }
}

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    await connectToDatabase();
    const body = await request.json();
    const updatedTech = await TechStack.findByIdAndUpdate(id, body, { new: true });
    if (!updatedTech) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ data: updatedTech }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update tech stack entry' }, { status: 500 });
  }
}
