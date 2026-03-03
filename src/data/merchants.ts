export interface Merchant {
  id: string;
  name: string;
  category: string;
  tags: string[];
  hasSvg: boolean;
  hasPng: boolean;
}

export const categories = [
  'payments',
  'banking',
  'fintech',
  'retail',
  'food',
  'travel',
  'tech',
  'crypto',
  'telecom',
  'entertainment',
] as const;

export type Category = typeof categories[number];

export const merchants: Merchant[] = [
  // Payments
  { id: 'visa', name: 'Visa', category: 'payments', tags: ['card', 'credit', 'debit'], hasSvg: true, hasPng: true },
  { id: 'mastercard', name: 'Mastercard', category: 'payments', tags: ['card', 'credit', 'debit'], hasSvg: true, hasPng: true },
  { id: 'amex', name: 'American Express', category: 'payments', tags: ['card', 'credit'], hasSvg: true, hasPng: true },
  { id: 'paypal', name: 'PayPal', category: 'payments', tags: ['digital', 'wallet'], hasSvg: true, hasPng: true },
  { id: 'stripe', name: 'Stripe', category: 'payments', tags: ['processing', 'api'], hasSvg: true, hasPng: true },
  { id: 'square', name: 'Square', category: 'payments', tags: ['pos', 'processing'], hasSvg: true, hasPng: true },
  { id: 'apple-pay', name: 'Apple Pay', category: 'payments', tags: ['mobile', 'wallet', 'nfc'], hasSvg: true, hasPng: true },
  { id: 'google-pay', name: 'Google Pay', category: 'payments', tags: ['mobile', 'wallet', 'nfc'], hasSvg: true, hasPng: true },
  { id: 'samsung-pay', name: 'Samsung Pay', category: 'payments', tags: ['mobile', 'wallet', 'nfc'], hasSvg: true, hasPng: true },
  { id: 'klarna', name: 'Klarna', category: 'payments', tags: ['bnpl', 'installments'], hasSvg: true, hasPng: true },
  { id: 'afterpay', name: 'Afterpay', category: 'payments', tags: ['bnpl', 'installments'], hasSvg: true, hasPng: true },
  { id: 'wise', name: 'Wise', category: 'payments', tags: ['transfer', 'forex'], hasSvg: true, hasPng: true },
  { id: 'revolut', name: 'Revolut', category: 'payments', tags: ['neobank', 'card'], hasSvg: true, hasPng: true },
  { id: 'venmo', name: 'Venmo', category: 'payments', tags: ['p2p', 'social'], hasSvg: true, hasPng: true },
  { id: 'cash-app', name: 'Cash App', category: 'payments', tags: ['p2p', 'mobile'], hasSvg: true, hasPng: true },
  { id: 'alipay', name: 'Alipay', category: 'payments', tags: ['china', 'mobile', 'wallet'], hasSvg: true, hasPng: true },
  { id: 'wechat-pay', name: 'WeChat Pay', category: 'payments', tags: ['china', 'mobile', 'wallet'], hasSvg: true, hasPng: true },
  { id: 'grabpay', name: 'GrabPay', category: 'payments', tags: ['sea', 'mobile', 'wallet'], hasSvg: true, hasPng: true },
  { id: 'touch-n-go', name: 'Touch \'n Go', category: 'payments', tags: ['malaysia', 'ewallet'], hasSvg: true, hasPng: true },
  { id: 'boost', name: 'Boost', category: 'payments', tags: ['malaysia', 'ewallet'], hasSvg: true, hasPng: true },
  { id: 'duitnow', name: 'DuitNow', category: 'payments', tags: ['malaysia', 'qr', 'transfer'], hasSvg: true, hasPng: true },
  { id: 'fpx', name: 'FPX', category: 'payments', tags: ['malaysia', 'bank-transfer'], hasSvg: true, hasPng: true },

  // Banking
  { id: 'maybank', name: 'Maybank', category: 'banking', tags: ['malaysia', 'bank'], hasSvg: true, hasPng: true },
  { id: 'cimb', name: 'CIMB', category: 'banking', tags: ['malaysia', 'bank'], hasSvg: true, hasPng: true },
  { id: 'public-bank', name: 'Public Bank', category: 'banking', tags: ['malaysia', 'bank'], hasSvg: true, hasPng: true },
  { id: 'rhb', name: 'RHB', category: 'banking', tags: ['malaysia', 'bank'], hasSvg: true, hasPng: true },
  { id: 'hong-leong', name: 'Hong Leong Bank', category: 'banking', tags: ['malaysia', 'bank'], hasSvg: true, hasPng: true },
  { id: 'hsbc', name: 'HSBC', category: 'banking', tags: ['international', 'bank'], hasSvg: true, hasPng: true },
  { id: 'standard-chartered', name: 'Standard Chartered', category: 'banking', tags: ['international', 'bank'], hasSvg: true, hasPng: true },
  { id: 'chase', name: 'Chase', category: 'banking', tags: ['usa', 'bank'], hasSvg: true, hasPng: true },
  { id: 'bank-of-america', name: 'Bank of America', category: 'banking', tags: ['usa', 'bank'], hasSvg: true, hasPng: true },
  { id: 'wells-fargo', name: 'Wells Fargo', category: 'banking', tags: ['usa', 'bank'], hasSvg: true, hasPng: true },

  // Crypto
  { id: 'binance', name: 'Binance', category: 'crypto', tags: ['exchange', 'cex'], hasSvg: true, hasPng: true },
  { id: 'coinbase', name: 'Coinbase', category: 'crypto', tags: ['exchange', 'cex'], hasSvg: true, hasPng: true },
  { id: 'kraken', name: 'Kraken', category: 'crypto', tags: ['exchange', 'cex'], hasSvg: true, hasPng: true },
  { id: 'bybit', name: 'Bybit', category: 'crypto', tags: ['exchange', 'derivatives'], hasSvg: true, hasPng: true },
  { id: 'okx', name: 'OKX', category: 'crypto', tags: ['exchange', 'cex'], hasSvg: true, hasPng: true },
  { id: 'metamask', name: 'MetaMask', category: 'crypto', tags: ['wallet', 'ethereum'], hasSvg: true, hasPng: true },
  { id: 'ledger', name: 'Ledger', category: 'crypto', tags: ['hardware', 'wallet'], hasSvg: true, hasPng: true },
  { id: 'trezor', name: 'Trezor', category: 'crypto', tags: ['hardware', 'wallet'], hasSvg: true, hasPng: true },
  { id: 'luno', name: 'Luno', category: 'crypto', tags: ['exchange', 'malaysia'], hasSvg: true, hasPng: true },

  // Retail
  { id: 'amazon', name: 'Amazon', category: 'retail', tags: ['ecommerce', 'marketplace'], hasSvg: true, hasPng: true },
  { id: 'shopee', name: 'Shopee', category: 'retail', tags: ['ecommerce', 'sea'], hasSvg: true, hasPng: true },
  { id: 'lazada', name: 'Lazada', category: 'retail', tags: ['ecommerce', 'sea'], hasSvg: true, hasPng: true },
  { id: 'alibaba', name: 'Alibaba', category: 'retail', tags: ['ecommerce', 'b2b'], hasSvg: true, hasPng: true },
  { id: 'ebay', name: 'eBay', category: 'retail', tags: ['ecommerce', 'auction'], hasSvg: true, hasPng: true },
  { id: 'walmart', name: 'Walmart', category: 'retail', tags: ['supermarket', 'usa'], hasSvg: true, hasPng: true },
  { id: 'target', name: 'Target', category: 'retail', tags: ['supermarket', 'usa'], hasSvg: true, hasPng: true },

  // Food
  { id: 'grab-food', name: 'GrabFood', category: 'food', tags: ['delivery', 'sea'], hasSvg: true, hasPng: true },
  { id: 'foodpanda', name: 'Foodpanda', category: 'food', tags: ['delivery', 'sea'], hasSvg: true, hasPng: true },
  { id: 'uber-eats', name: 'Uber Eats', category: 'food', tags: ['delivery', 'international'], hasSvg: true, hasPng: true },
  { id: 'doordash', name: 'DoorDash', category: 'food', tags: ['delivery', 'usa'], hasSvg: true, hasPng: true },
  { id: 'starbucks', name: 'Starbucks', category: 'food', tags: ['coffee', 'chain'], hasSvg: true, hasPng: true },
  { id: 'mcdonalds', name: 'McDonald\'s', category: 'food', tags: ['fastfood', 'chain'], hasSvg: true, hasPng: true },

  // Tech
  { id: 'apple', name: 'Apple', category: 'tech', tags: ['hardware', 'software'], hasSvg: true, hasPng: true },
  { id: 'google', name: 'Google', category: 'tech', tags: ['search', 'cloud'], hasSvg: true, hasPng: true },
  { id: 'microsoft', name: 'Microsoft', category: 'tech', tags: ['software', 'cloud'], hasSvg: true, hasPng: true },
  { id: 'meta', name: 'Meta', category: 'tech', tags: ['social', 'vr'], hasSvg: true, hasPng: true },
  { id: 'netflix', name: 'Netflix', category: 'entertainment', tags: ['streaming', 'video'], hasSvg: true, hasPng: true },
  { id: 'spotify', name: 'Spotify', category: 'entertainment', tags: ['streaming', 'music'], hasSvg: true, hasPng: true },
  { id: 'disney-plus', name: 'Disney+', category: 'entertainment', tags: ['streaming', 'video'], hasSvg: true, hasPng: true },

  // Telecom
  { id: 'maxis', name: 'Maxis', category: 'telecom', tags: ['malaysia', 'mobile'], hasSvg: true, hasPng: true },
  { id: 'celcom', name: 'Celcom', category: 'telecom', tags: ['malaysia', 'mobile'], hasSvg: true, hasPng: true },
  { id: 'digi', name: 'Digi', category: 'telecom', tags: ['malaysia', 'mobile'], hasSvg: true, hasPng: true },
  { id: 'unifi', name: 'Unifi', category: 'telecom', tags: ['malaysia', 'broadband'], hasSvg: true, hasPng: true },

  // Travel
  { id: 'airasia', name: 'AirAsia', category: 'travel', tags: ['airline', 'budget'], hasSvg: true, hasPng: true },
  { id: 'malaysia-airlines', name: 'Malaysia Airlines', category: 'travel', tags: ['airline', 'national'], hasSvg: true, hasPng: true },
  { id: 'grab', name: 'Grab', category: 'travel', tags: ['rideshare', 'sea'], hasSvg: true, hasPng: true },
  { id: 'uber', name: 'Uber', category: 'travel', tags: ['rideshare', 'international'], hasSvg: true, hasPng: true },
  { id: 'airbnb', name: 'Airbnb', category: 'travel', tags: ['accommodation', 'sharing'], hasSvg: true, hasPng: true },
  { id: 'booking', name: 'Booking.com', category: 'travel', tags: ['accommodation', 'ota'], hasSvg: true, hasPng: true },
  { id: 'agoda', name: 'Agoda', category: 'travel', tags: ['accommodation', 'ota', 'sea'], hasSvg: true, hasPng: true },
];

export function getMerchantById(id: string): Merchant | undefined {
  return merchants.find(m => m.id === id);
}

export function searchMerchants(query: string): Merchant[] {
  const q = query.toLowerCase();
  return merchants.filter(m => 
    m.id.includes(q) || 
    m.name.toLowerCase().includes(q) ||
    m.category.includes(q) ||
    m.tags.some(t => t.includes(q))
  );
}

export function getMerchantsByCategory(category: string): Merchant[] {
  return merchants.filter(m => m.category === category);
}
