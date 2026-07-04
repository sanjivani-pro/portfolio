import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Certificate from '@/models/Certificate';

export async function GET() {
  try {
    await connectToDatabase();
    const certificates = await Certificate.find({}).sort({ created_at: -1 });
    return NextResponse.json({ data: certificates }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch certificates' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const newCertificate = await Certificate.create(body);
    return NextResponse.json({ data: newCertificate }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create certificate' }, { status: 500 });
  }
}
