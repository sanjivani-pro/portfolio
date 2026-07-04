import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Certificate from '@/models/Certificate';

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    await connectToDatabase();
    const deletedCertificate = await Certificate.findByIdAndDelete(id);
    if (!deletedCertificate) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ message: 'Deleted successfully' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete certificate' }, { status: 500 });
  }
}

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    await connectToDatabase();
    const body = await request.json();
    const updatedCertificate = await Certificate.findByIdAndUpdate(id, body, { new: true });
    if (!updatedCertificate) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ data: updatedCertificate }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update certificate' }, { status: 500 });
  }
}
