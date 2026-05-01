'use client';
import { useEffect, useState } from 'react';
import WarningBanner from '@/components/WarningBanner';
import TodaySummary from '@/components/TodaySummary';
import AlternativeSpend from '@/components/AlternativeSpend';
import ReceiptUpload from '@/components/ReceiptUpload';
import { getTodayRecords, getTodayTotal, getTodayCups, getSettings, getAllTimeTotal } from '@/lib/storage';

export default function Home() {
  const [todayTotal, setTodayTotal] = useState(0);
  const [cups, setCups] = useState(0);
  const [settings, setSettings] = useState({ dailyLimit: 500 });
  const [todayRecords, setTodayRecords] = useState([]);
  const [allTimeTotal, setAllTimeTotal] = useState(0);

  function reload() {
    setTodayTotal(getTodayTotal());
    setCups(getTodayCups());
    setSettings(getSettings());
    setTodayRecords(getTodayRecords());
    setAllTimeTotal(getAllTimeTotal());
  }

  useEffect(() => { reload(); }, []);

  // 今月の合計
  const thisMonth = new Date().toISOString().slice(0, 7);
  const monthlyTotal = typeof window !== 'undefined'
    ? (() => {
        try {
          const records = JSON.parse(localStorage.getItem('coffee_records') || '[]');
          return records.filter(r => r.date?.startsWith(thisMonth)).reduce((s, r) => s + r.totalCoffeeAmount, 0);
        } catch { return 0; }
      })()
    : 0;

  return (
    <div className="p-4 space-y-4">
      <div className="pt-4 pb-2">
        <h1 className="text-2xl font-bold text-coffee-800 flex items-center gap-2">
          ☕ コーヒー警告君
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">{new Date().toLocaleDateString('ja-JP', { month: 'long', day: 'numeric', weekday: 'short' })}</p>
      </div>

      <WarningBanner todayTotal={todayTotal} dailyLimit={settings.dailyLimit} />

      <TodaySummary todayTotal={todayTotal} dailyLimit={settings.dailyLimit} cups={cups} />

      <ReceiptUpload onSaved={reload} />

      {todayRecords.length > 0 && (
        <div className="bg-white rounded-2xl border border-coffee-100 shadow-sm p-4">
          <h2 className="text-sm font-semibold text-gray-600 mb-3">今日の記録</h2>
          <div className="space-y-2">
            {todayRecords.map(r => (
              <div key={r.id} className="flex justify-between items-start text-sm py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="font-medium text-gray-700">{r.storeName || '店舗名不明'}</p>
                  <p className="text-xs text-gray-400">
                    {r.items.filter(i => i.isCoffee).map(i => `${i.name}${i.qty > 1 ? ` ×${i.qty}` : ''}`).join('、')}
                  </p>
                </div>
                <p className="font-semibold text-coffee-600 ml-2">¥{r.totalCoffeeAmount.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {monthlyTotal > 0 && (
        <AlternativeSpend totalAmount={monthlyTotal} label="今月" />
      )}

      {allTimeTotal > todayTotal && (
        <div className="bg-white rounded-2xl border border-coffee-100 shadow-sm p-4 text-center">
          <p className="text-xs text-gray-400">通算コーヒー代</p>
          <p className="text-2xl font-bold text-coffee-700 mt-1">¥{allTimeTotal.toLocaleString()}</p>
        </div>
      )}
    </div>
  );
}
