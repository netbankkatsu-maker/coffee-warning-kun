'use client';
import { useRef, useState } from 'react';
import { saveRecord, generateId } from '@/lib/storage';

export default function ReceiptUpload({ onSaved }) {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(null);
  const [imageData, setImageData] = useState(null);
  const [mimeType, setMimeType] = useState('image/jpeg');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const fileRef = useRef();
  const cameraRef = useRef();

  function handleFile(file) {
    if (!file) return;
    setMimeType(file.type || 'image/jpeg');
    const reader = new FileReader();
    reader.onload = e => {
      setPreview(e.target.result);
      // base64部分だけ取り出す
      const base64 = e.target.result.split(',')[1];
      setImageData(base64);
      setResult(null);
      setError('');
    };
    reader.readAsDataURL(file);
  }

  async function analyze() {
    if (!imageData) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: imageData, mimeType }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (e) {
      setError(e.message || '解析に失敗しました');
    } finally {
      setLoading(false);
    }
  }

  function toggleCoffee(idx) {
    setResult(prev => ({
      ...prev,
      items: prev.items.map((item, i) =>
        i === idx ? { ...item, isCoffee: !item.isCoffee } : item
      ),
    }));
  }

  function save() {
    const coffeeItems = result.items.filter(i => i.isCoffee);
    const total = coffeeItems.reduce((s, i) => s + i.price * i.qty, 0);
    const record = {
      id: generateId(),
      date: result.purchaseDate,
      storeName: result.storeName,
      items: result.items,
      totalCoffeeAmount: total,
      createdAt: Date.now(),
    };
    saveRecord(record);
    setOpen(false);
    setPreview(null);
    setImageData(null);
    setResult(null);
    onSaved?.();
  }

  function reset() {
    setPreview(null);
    setImageData(null);
    setResult(null);
    setError('');
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full bg-coffee-600 hover:bg-coffee-700 active:bg-coffee-800 text-white font-bold py-4 rounded-2xl text-base shadow-md transition-colors flex items-center justify-center gap-2"
      >
        <span className="text-xl">📸</span> レシートを読み込む
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-md rounded-t-3xl p-5 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg text-gray-800">レシート読み込み</h2>
              <button
                onClick={() => { setOpen(false); reset(); }}
                className="text-gray-400 text-2xl leading-none"
              >×</button>
            </div>

            {!preview ? (
              <div className="space-y-3">
                <button
                  onClick={() => cameraRef.current.click()}
                  className="w-full border-2 border-dashed border-coffee-300 rounded-2xl py-8 flex flex-col items-center gap-2 text-coffee-500 active:bg-coffee-50"
                >
                  <span className="text-4xl">📷</span>
                  <span className="font-semibold">カメラで撮影</span>
                  <span className="text-xs text-gray-400">スマホのカメラを起動します</span>
                </button>
                <button
                  onClick={() => fileRef.current.click()}
                  className="w-full border-2 border-dashed border-gray-200 rounded-2xl py-6 flex flex-col items-center gap-2 text-gray-400 active:bg-gray-50"
                >
                  <span className="text-3xl">🖼️</span>
                  <span className="text-sm">ファイルから選択</span>
                </button>
                <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={e => handleFile(e.target.files?.[0])} />
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => handleFile(e.target.files?.[0])} />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img src={preview} alt="レシート" className="w-full rounded-xl object-contain max-h-60" />
                  <button onClick={reset} className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm">×</button>
                </div>

                {!result && (
                  <button
                    onClick={analyze}
                    disabled={loading}
                    className="w-full bg-coffee-600 disabled:bg-coffee-300 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <><span className="animate-spin">⏳</span> 解析中...</>
                    ) : (
                      <><span>🔍</span> 解析する</>
                    )}
                  </button>
                )}

                {error && (
                  <p className="text-red-500 text-sm bg-red-50 rounded-xl p-3">{error}</p>
                )}

                {result && (
                  <div className="space-y-3">
                    <div className="bg-gray-50 rounded-xl p-3 text-sm">
                      <p className="font-semibold text-gray-700">{result.storeName || '店舗名不明'}</p>
                      <p className="text-gray-400 text-xs">{result.purchaseDate}</p>
                    </div>

                    <p className="text-xs text-gray-500 font-medium">タップでコーヒー判定を切り替え</p>
                    <div className="space-y-2">
                      {result.items.map((item, i) => (
                        <button
                          key={i}
                          onClick={() => toggleCoffee(i)}
                          className={`w-full flex justify-between items-center rounded-xl px-3 py-2.5 text-sm border transition-colors ${
                            item.isCoffee
                              ? 'bg-coffee-50 border-coffee-300 text-coffee-800'
                              : 'bg-white border-gray-100 text-gray-500'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span>{item.isCoffee ? '☕' : '○'}</span>
                            <span>{item.name}</span>
                            {item.qty > 1 && <span className="text-xs">×{item.qty}</span>}
                          </span>
                          <span className="font-semibold">¥{(item.price * item.qty).toLocaleString()}</span>
                        </button>
                      ))}
                    </div>

                    {result.items.filter(i => i.isCoffee).length > 0 ? (
                      <div className="bg-coffee-50 rounded-xl p-3 text-sm font-semibold text-coffee-700 flex justify-between">
                        <span>コーヒー合計</span>
                        <span>¥{result.items.filter(i => i.isCoffee).reduce((s, i) => s + i.price * i.qty, 0).toLocaleString()}</span>
                      </div>
                    ) : (
                      <p className="text-center text-gray-400 text-sm py-2">コーヒー商品がありません</p>
                    )}

                    <button
                      onClick={save}
                      disabled={result.items.filter(i => i.isCoffee).length === 0}
                      className="w-full bg-coffee-600 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-3.5 rounded-xl"
                    >
                      保存する
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
