'use client';
import { useEffect, useState } from 'react';
import { getSettings, saveSettings } from '@/lib/storage';

const PRESETS = [300, 500, 700, 1000];

export default function SettingsPage() {
  const [limit, setLimit] = useState(500);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const s = getSettings();
    setLimit(s.dailyLimit ?? 500);
  }, []);

  function save() {
    saveSettings({ dailyLimit: limit });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="p-4 space-y-5">
      <div className="pt-4 pb-2">
        <h1 className="text-xl font-bold text-coffee-800">⚙️ 設定</h1>
      </div>

      <div className="bg-white rounded-2xl border border-coffee-100 shadow-sm p-5 space-y-5">
        <div>
          <h2 className="text-sm font-semibold text-gray-700 mb-1">1日のコーヒー代の上限</h2>
          <p className="text-xs text-gray-400 mb-4">この金額を超えると警告が表示されます</p>

          <div className="text-center mb-4">
            <span className="text-4xl font-bold text-coffee-700">¥{limit.toLocaleString()}</span>
            <span className="text-gray-400 text-sm ml-1">/ 日</span>
          </div>

          <input
            type="range"
            min={100}
            max={3000}
            step={50}
            value={limit}
            onChange={e => setLimit(Number(e.target.value))}
            className="w-full accent-coffee-600"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>¥100</span>
            <span>¥3,000</span>
          </div>
        </div>

        <div>
          <p className="text-xs text-gray-500 mb-2">プリセット</p>
          <div className="grid grid-cols-4 gap-2">
            {PRESETS.map(p => (
              <button
                key={p}
                onClick={() => setLimit(p)}
                className={`py-2 rounded-xl text-sm font-semibold transition-colors ${
                  limit === p
                    ? 'bg-coffee-600 text-white'
                    : 'bg-coffee-50 text-coffee-600'
                }`}
              >
                ¥{p}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={save}
          className={`w-full py-3.5 rounded-xl font-bold text-white transition-colors ${
            saved ? 'bg-green-500' : 'bg-coffee-600 active:bg-coffee-700'
          }`}
        >
          {saved ? '✓ 保存しました' : '保存する'}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-coffee-100 shadow-sm p-5">
        <h2 className="text-sm font-semibold text-gray-700 mb-1">このアプリについて</h2>
        <p className="text-xs text-gray-400 leading-relaxed">
          レシートの写真を撮影するとコーヒー商品を自動検出し、1日の支出を記録します。
          データはこのスマホにのみ保存されます。
        </p>
        <div className="mt-3 pt-3 border-t border-gray-50">
          <p className="text-xs text-gray-400">使用AI: Groq (llama-3.2-11b-vision)</p>
        </div>
      </div>
    </div>
  );
}
