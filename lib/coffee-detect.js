const COFFEE_KEYWORDS = [
  'コーヒー', 'coffee', 'Coffee', 'COFFEE',
  'カフェ', 'ラテ', 'latte', 'Latte',
  'カプチーノ', 'espresso', 'Espresso', 'エスプレッソ',
  'アメリカーノ', 'マキアート', 'モカ', 'mocha',
  'フラペチーノ', 'フラッペ', 'ドリップ', 'ブレンド',
  'キャラメルマキアート', 'カフェラテ', 'カフェモカ',
  'アイスコーヒー', 'ホットコーヒー', 'ブラックコーヒー',
  'コールドブリュー', 'cold brew',
  'スタバ', 'starbucks', 'ドトール', 'タリーズ', 'コメダ',
];

export function isCoffeeItem(name) {
  const lower = name.toLowerCase();
  return COFFEE_KEYWORDS.some(kw => lower.includes(kw.toLowerCase()));
}
