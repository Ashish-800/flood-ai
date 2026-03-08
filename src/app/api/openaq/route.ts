import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch(`https://api.openaq.org/v2/latest?coordinates=28.6139,77.2090&radius=25000&limit=1`, {
      headers: {
        'X-API-Key': process.env.NEXT_PUBLIC_OPENAQ_API_KEY || ''
      }
    });
    
    if (!res.ok) throw new Error('OpenAQ failed');
    const data = await res.json();
    
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
