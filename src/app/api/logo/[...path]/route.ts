import { NextRequest, NextResponse } from 'next/server';
import { getMerchantById } from '@/data/merchants';
import fs from 'fs';
import path from 'path';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: pathParts } = await params;
  
  if (!pathParts || pathParts.length === 0) {
    return NextResponse.json({ error: 'Logo path required' }, { status: 400 });
  }

  // Parse path like "visa.svg" or "visa.png" or "visa/logo.svg"
  const fullPath = pathParts.join('/');
  const match = fullPath.match(/^([a-z0-9-]+)\.(svg|png)$/i);
  
  if (!match) {
    return NextResponse.json({ 
      error: 'Invalid format. Use /api/logo/{merchant-id}.{svg|png}' 
    }, { status: 400 });
  }

  const [, merchantId, format] = match;
  const merchant = getMerchantById(merchantId);

  if (!merchant) {
    return NextResponse.json({ error: 'Merchant not found' }, { status: 404 });
  }

  // Check if logo file exists
  const logoPath = path.join(process.cwd(), 'public', 'logos', format, `${merchantId}.${format}`);
  
  if (!fs.existsSync(logoPath)) {
    // Return placeholder SVG if not found
    if (format === 'svg') {
      const placeholder = generatePlaceholderSVG(merchant.name);
      return new NextResponse(placeholder, {
        headers: {
          'Content-Type': 'image/svg+xml',
          'Cache-Control': 'public, max-age=86400',
        },
      });
    }
    return NextResponse.json({ 
      error: 'Logo file not available yet',
      merchant: merchant.name,
      placeholder: `/api/logo/${merchantId}.svg`
    }, { status: 404 });
  }

  const file = fs.readFileSync(logoPath);
  const contentType = format === 'svg' ? 'image/svg+xml' : 'image/png';

  return new NextResponse(file, {
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Access-Control-Allow-Origin': '*',
    },
  });
}

function generatePlaceholderSVG(name: string): string {
  const initials = name
    .split(' ')
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  
  // Generate a consistent color from the name
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect width="100" height="100" rx="12" fill="hsl(${hue}, 60%, 50%)"/>
  <text x="50" y="50" dominant-baseline="central" text-anchor="middle" 
        font-family="system-ui, -apple-system, sans-serif" font-weight="600" 
        font-size="36" fill="white">${initials}</text>
</svg>`;
}
