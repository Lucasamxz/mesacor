import React from 'react';

export function SectionTitle({ subtitle, title }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      {subtitle && (
        <span className="text-brandGold font-bold text-xs uppercase tracking-widest block mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
        {title}
      </h2>
      <div className="w-20 h-1 bg-brandGold mx-auto mt-4 rounded-full"></div>
    </div>
  );
}