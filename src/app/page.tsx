'use client';

import { useState, useMemo } from 'react';
import { merchants, categories, type Merchant, type Category } from '@/data/merchants';

export default function Home() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');

  const filteredMerchants = useMemo(() => {
    return merchants.filter(m => {
      const matchesSearch = !search || 
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.id.includes(search.toLowerCase()) ||
        m.tags.some(t => t.includes(search.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'all' || m.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  const groupedMerchants = useMemo(() => {
    const groups: Record<string, Merchant[]> = {};
    filteredMerchants.forEach(m => {
      if (!groups[m.category]) groups[m.category] = [];
      groups[m.category].push(m);
    });
    return groups;
  }, [filteredMerchants]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                MerchantLogos
              </h1>
              <p className="text-gray-400 text-sm mt-1">
                High quality merchant & brand logos in SVG & PNG
              </p>
            </div>
            <div className="flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search merchants..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            All ({merchants.length})
          </button>
          {categories.map(cat => {
            const count = merchants.filter(m => m.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize ${
                  selectedCategory === cat
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Results */}
        {Object.entries(groupedMerchants).map(([category, items]) => (
          <section key={category} className="mb-12">
            <h2 className="text-xl font-semibold capitalize mb-4 text-gray-200">
              {category}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {items.map(merchant => (
                <MerchantCard key={merchant.id} merchant={merchant} />
              ))}
            </div>
          </section>
        ))}

        {filteredMerchants.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No merchants found for &quot;{search}&quot;
          </div>
        )}

        {/* API Docs */}
        <section className="mt-16 pt-8 border-t border-gray-800">
          <h2 className="text-2xl font-bold mb-6">API</h2>
          <div className="bg-gray-800 rounded-lg p-6 space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-blue-400 mb-2">Get Logo</h3>
              <code className="block bg-gray-900 p-3 rounded text-sm text-green-400">
                GET /api/logo/&#123;merchant-id&#125;.&#123;svg|png&#125;
              </code>
              <p className="text-gray-400 text-sm mt-2">
                Example: <code className="text-blue-300">/api/logo/visa.svg</code> or <code className="text-blue-300">/api/logo/paypal.png</code>
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-blue-400 mb-2">Direct CDN URLs</h3>
              <code className="block bg-gray-900 p-3 rounded text-sm text-green-400">
                /logos/svg/&#123;merchant-id&#125;.svg<br/>
                /logos/png/&#123;merchant-id&#125;.png
              </code>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-blue-400 mb-2">List All Merchants</h3>
              <code className="block bg-gray-900 p-3 rounded text-sm text-green-400">
                GET /api/merchants
              </code>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-800 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>MerchantLogos — Free merchant logo collection</p>
          <p className="mt-2">All trademarks belong to their respective owners</p>
        </div>
      </footer>
    </div>
  );
}

function MerchantCard({ merchant }: { merchant: Merchant }) {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const svgUrl = `/api/logo/${merchant.id}.svg`;
  const pngUrl = `/api/logo/${merchant.id}.png`;

  return (
    <div className="group bg-gray-800/50 hover:bg-gray-800 rounded-xl p-4 transition-all hover:shadow-lg hover:shadow-blue-500/10 border border-gray-700/50 hover:border-gray-600">
      <div className="aspect-square bg-white rounded-lg mb-3 p-4 flex items-center justify-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={svgUrl}
          alt={merchant.name}
          className="max-w-full max-h-full object-contain"
        />
      </div>
      <h3 className="font-medium text-sm truncate" title={merchant.name}>
        {merchant.name}
      </h3>
      <p className="text-xs text-gray-500 mb-3">{merchant.id}</p>
      
      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => copyToClipboard(svgUrl, 'svg')}
          className="flex-1 px-2 py-1 text-xs bg-gray-700 hover:bg-gray-600 rounded transition-colors"
        >
          {copied === 'svg' ? '✓' : 'SVG'}
        </button>
        <button
          onClick={() => copyToClipboard(pngUrl, 'png')}
          className="flex-1 px-2 py-1 text-xs bg-gray-700 hover:bg-gray-600 rounded transition-colors"
        >
          {copied === 'png' ? '✓' : 'PNG'}
        </button>
        <a
          href={svgUrl}
          download={`${merchant.id}.svg`}
          className="flex-1 px-2 py-1 text-xs bg-blue-600 hover:bg-blue-500 rounded transition-colors text-center"
        >
          ↓
        </a>
      </div>
    </div>
  );
}
