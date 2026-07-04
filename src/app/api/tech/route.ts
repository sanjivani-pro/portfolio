import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import TechStack from '@/models/TechStack';

export async function GET() {
  try {
    await connectToDatabase();
    const techStack = await TechStack.find({}).sort({ created_at: -1 });
    return NextResponse.json({ data: techStack }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch tech stack' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const newTech = await TechStack.create(body);
    return NextResponse.json({ data: newTech }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create tech stack entry' }, { status: 500 });
  }
}
