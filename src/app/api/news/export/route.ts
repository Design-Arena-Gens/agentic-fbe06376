import { fetchSportsAINews } from '@/lib/news';
import { NextResponse } from 'next/server';
import * as XLSX from 'xlsx';

export async function GET() {
  try {
    const news = await fetchSportsAINews();

    const worksheetData = news.map((item, index) => ({
      N: index + 1,
      Título: item.title,
      Resumen: item.description,
      Enlace: item.link,
      Publicado: item.publishedAt,
    }));

    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Noticias IA Deportes');

    const buffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'buffer' });

    return new NextResponse(buffer, {
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="noticias-ia-deportes.xlsx"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Error desconocido al generar el Excel';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
