'use client';
import { calcAlternatives } from '@/lib/alternatives';

export default function AlternativeSpend({ totalAmount, label = '今月' }) {
  if (totalAmount <= 0) return null;
  const alts = calcAlternatives(totalAmount);

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
      <p className="text-xs font-semibold text-amber-700 mb-3">
        💭 {label}の ¥{totalAmount.toLocaleString()} があったら...
      </p>
      <div className="grid grid-cols-3 gap-2">
        {alts.map(a => (
          <div key={a.label} className="bg-white rounded-xl p-2.5 text-center shadow-sm border border-amber-100">
            <p className="text-xl mb-1">{a.emoji}</p>
            <p className="text-coffee-700 font-bold text-sm leading-none">{a.count}</p>
            <p className="text-gray-400 text-xs mt-0.5 leading-tight">{a.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
