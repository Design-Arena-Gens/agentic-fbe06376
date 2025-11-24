import { NextResponse } from 'next/server';
import { fetchSportsAINews } from '@/lib/news';

export async function GET() {
  try {
    const news = await fetchSportsAINews();
    return NextResponse.json({ news });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Error desconocido al obtener noticias';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
