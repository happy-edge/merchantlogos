import { merchants } from '../src/data/merchants';
import fs from 'fs';
import path from 'path';

const SVG_DIR = path.join(__dirname, '../public/logos/svg');
const PNG_DIR = path.join(__dirname, '../public/logos/png');

// Ensure directories exist
fs.mkdirSync(SVG_DIR, { recursive: true });
fs.mkdirSync(PNG_DIR, { recursive: true });

function generateSVG(name: string, id: string): string {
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
  
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="200" height="200">
  <defs>
    <linearGradient id="grad-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${hue}, 70%, 55%);stop-opacity:1" />
      <stop offset="100%" style="stop-color:hsl(${(hue + 30) % 360}, 60%, 45%);stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100" height="100" rx="16" fill="url(#grad-${id})"/>
  <text x="50" y="50" dominant-baseline="central" text-anchor="middle" 
        font-family="system-ui, -apple-system, BlinkMacSystemFont, sans-serif" 
        font-weight="700" font-size="32" fill="white" 
        style="text-shadow: 0 2px 4px rgba(0,0,0,0.2)">${initials}</text>
</svg>`;
}

console.log('Generating placeholder logos...');

merchants.forEach(merchant => {
  const svg = generateSVG(merchant.name, merchant.id);
  const svgPath = path.join(SVG_DIR, `${merchant.id}.svg`);
  
  // Only write if doesn't exist (don't overwrite real logos)
  if (!fs.existsSync(svgPath)) {
    fs.writeFileSync(svgPath, svg);
    console.log(`  Created: ${merchant.id}.svg`);
  } else {
    console.log(`  Skipped: ${merchant.id}.svg (exists)`);
  }
});

console.log(`\nDone! Generated ${merchants.length} placeholder logos.`);
console.log('\nNext: Replace placeholders with real logos in /public/logos/svg/');
