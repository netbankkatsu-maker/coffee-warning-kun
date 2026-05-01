export const ALTERNATIVES = [
  { label: 'スタバ1杯',     price: 550,  emoji: '☕' },
  { label: 'コンビニランチ', price: 500,  emoji: '🍱' },
  { label: 'ラーメン',       price: 900,  emoji: '🍜' },
  { label: '映画1本',        price: 1800, emoji: '🎬' },
  { label: '文庫本',         price: 700,  emoji: '📚' },
  { label: '積立貯金',       price: 1000, emoji: '💰' },
];

export function calcAlternatives(totalAmount) {
  return ALTERNATIVES.map(a => ({
    ...a,
    count: (totalAmount / a.price).toFixed(1),
  })).filter(a => parseFloat(a.count) >= 0.5);
}
