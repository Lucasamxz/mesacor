import React from 'react';
import { Camera } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

const instaPosts = [
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=80"
];

export function InstagramSection() {
  return (
    <section id="instagram" className="py-20 bg-brandCard/40 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-brandGold font-bold text-xs uppercase tracking-widest block mb-2">BASTIDORES E NOVIDADES</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">SIGA A MESA COR</h2>
          <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-block text-brandGold font-bold text-sm mt-2 hover:underline">
            {SITE_CONFIG.instagramUser}
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instaPosts.map((imgUrl, index) => (
            <div key={index} className="relative group h-64 rounded-2xl overflow-hidden border border-gray-800">
              <img
                src={imgUrl}
                alt={`Publicação do Instagram ${index + 1}`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera className="w-8 h-8 text-white" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}