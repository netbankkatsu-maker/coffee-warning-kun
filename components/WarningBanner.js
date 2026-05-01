'use client';

export default function WarningBanner({ todayTotal, dailyLimit }) {
  if (dailyLimit <= 0) return null;

  const ratio = todayTotal / dailyLimit;

  if (ratio >= 1) {
    const over = todayTotal - dailyLimit;
    return (
      <div className="bg-red-100 border-l-4 border-red-500 rounded-xl p-4 flex items-start gap-3">
        <span className="text-2xl">🚨</span>
        <div>
          <p className="font-bold text-red-700 text-sm">上限を超えています！</p>
          <p className="text-red-600 text-xs mt-0.5">今日は上限より <strong>{over.toLocaleString()}円</strong> 多く飲んでいます</p>
        </div>
      </div>
    );
  }

  if (ratio >= 0.8) {
    const remaining = dailyLimit - todayTotal;
    return (
      <div className="bg-yellow-100 border-l-4 border-yellow-500 rounded-xl p-4 flex items-start gap-3">
        <span className="text-2xl">⚠️</span>
        <div>
          <p className="font-bold text-yellow-700 text-sm">上限に近づいています</p>
          <p className="text-yellow-600 text-xs mt-0.5">残り <strong>{remaining.toLocaleString()}円</strong> で上限です</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-green-100 border-l-4 border-green-500 rounded-xl p-4 flex items-start gap-3">
      <span className="text-2xl">✅</span>
      <div>
        <p className="font-bold text-green-700 text-sm">今日はまだ大丈夫です</p>
        <p className="text-green-600 text-xs mt-0.5">残り <strong>{(dailyLimit - todayTotal).toLocaleString()}円</strong> の余裕があります</p>
      </div>
    </div>
  );
}
