'use client';

export default function TodaySummary({ todayTotal, dailyLimit, cups }) {
  const ratio = dailyLimit > 0 ? Math.min(todayTotal / dailyLimit, 1) : 0;
  const barColor = ratio >= 1 ? 'bg-red-500' : ratio >= 0.8 ? 'bg-yellow-400' : 'bg-coffee-400';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-coffee-100 p-5">
      <div className="flex justify-between items-end mb-3">
        <div>
          <p className="text-xs text-gray-400 mb-1">今日のコーヒー代</p>
          <p className="text-3xl font-bold text-coffee-700">
            ¥{todayTotal.toLocaleString()}
          </p>
          {dailyLimit > 0 && (
            <p className="text-xs text-gray-400 mt-0.5">上限 ¥{dailyLimit.toLocaleString()}</p>
          )}
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400 mb-1">杯数</p>
          <p className="text-3xl font-bold text-coffee-600">{cups}<span className="text-base font-normal text-gray-400 ml-1">杯</span></p>
        </div>
      </div>
      {dailyLimit > 0 && (
        <div className="w-full bg-coffee-100 rounded-full h-2.5 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
            style={{ width: `${ratio * 100}%` }}
          />
        </div>
      )}
    </div>
  );
}
