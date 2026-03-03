import { NextRequest, NextResponse } from 'next/server';
import { merchants, categories, searchMerchants, getMerchantsByCategory } from '@/data/merchants';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');
  const category = searchParams.get('category');

  let results = merchants;

  if (query) {
    results = searchMerchants(query);
  } else if (category) {
    results = getMerchantsByCategory(category);
  }

  return NextResponse.json({
    count: results.length,
    categories: [...categories],
    merchants: results.map(m => ({
      ...m,
      urls: {
        svg: `/api/logo/${m.id}.svg`,
        png: `/api/logo/${m.id}.png`,
      }
    }))
  }, {
    headers: {
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Allow-Origin': '*',
    }
  });
}
