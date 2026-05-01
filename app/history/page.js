'use client';
import { useEffect, useState } from 'react';
import { getRecords, deleteRecord } from '@/lib/storage';

export default function HistoryPage() {
  const [records, setRecords] = useState([]);
  const [confirmId, setConfirmId] = useState(null);

  function load() { setRecords(getRecords()); }
  useEffect(() => { load(); }, []);

  function handleDelete(id) {
    if (confirmId === id) {
      deleteRecord(id);
      setConfirmId(null);
      load();
    } else {
      setConfirmId(id);
    }
  }

  // 月別グループ
  const grouped = records.reduce((acc, r) => {
    const month = r.date?.slice(0, 7) || '不明';
    if (!acc[month]) acc[month] = [];
    acc[month].push(r);
    return acc;
  }, {});

  const months = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  return (
    <div className="p-4 space-y-4">
      <div className="pt-4 pb-2">
        <h1 className="text-xl font-bold text-coffee-800">📋 履歴</h1>
      </div>

      {records.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">☕</p>
          <p className="text-sm">まだ記録がありません</p>
          <p className="text-xs mt-1">ホームからレシートを読み込んでください</p>
        </div>
      ) : (
        months.map(month => {
          const monthRecords = grouped[month];
          const monthTotal = monthRecords.reduce((s, r) => s + r.totalCoffeeAmount, 0);
          const monthCups = monthRecords.reduce(
            (s, r) => s + r.items.filter(i => i.isCoffee).reduce((ss, i) => ss + i.qty, 0), 0
          );
          const [y, m] = month.split('-');
          const monthLabel = `${y}年${parseInt(m)}月`;

          return (
            <div key={month}>
              <div className="flex justify-between items-baseline mb-2 px-1">
                <h2 className="text-sm font-bold text-gray-600">{monthLabel}</h2>
                <p className="text-xs text-gray-400">合計 ¥{monthTotal.toLocaleString()} / {monthCups}杯</p>
              </div>
              <div className="space-y-2">
                {monthRecords.map(r => (
                  <div key={r.id} className="bg-white rounded-2xl border border-coffee-100 shadow-sm p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2">
                          <p className="text-sm font-semibold text-gray-700 truncate">{r.storeName || '店舗名不明'}</p>
                          <p className="text-xs text-gray-400 shrink-0">{r.date}</p>
                        </div>
                        <div className="mt-1 space-y-0.5">
                          {r.items.filter(i => i.isCoffee).map((item, i) => (
                            <p key={i} className="text-xs text-coffee-600">
                              ☕ {item.name}{item.qty > 1 ? ` ×${item.qty}` : ''} — ¥{(item.price * item.qty).toLocaleString()}
                            </p>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-3 shrink-0">
                        <p className="font-bold text-coffee-700">¥{r.totalCoffeeAmount.toLocaleString()}</p>
                        <button
                          onClick={() => handleDelete(r.id)}
                          className={`text-xs px-2 py-1 rounded-lg transition-colors ${
                            confirmId === r.id
                              ? 'bg-red-500 text-white'
                              : 'bg-gray-100 text-gray-400'
                          }`}
                        >
                          {confirmId === r.id ? '確認' : '削除'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
