import { isCoffeeItem } from '@/lib/coffee-detect';

export async function POST(req) {
  try {
    const { image, mimeType } = await req.json();
    if (!image) return Response.json({ error: '画像がありません' }, { status: 400 });

    const today = new Date().toISOString().slice(0, 10);
    const prompt = `このレシート画像を解析してください。

返すJSONの形式（このJSONだけを返し、他のテキストは含めないこと）:
{
  "storeName": "店舗名",
  "purchaseDate": "YYYY-MM-DD形式（不明なら${today}）",
  "items": [
    {"name": "商品名", "price": 単価の数値, "qty": 数量の数値}
  ]
}

ルール:
- 合計・小計・税・お預り・お釣り・ポイントは items に含めない
- price と qty は整数
- 数量不明なら qty は 1`;

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.2-11b-vision-preview',
        temperature: 0,
        messages: [{
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: `data:${mimeType || 'image/jpeg'};base64,${image}` },
            },
            { type: 'text', text: prompt },
          ],
        }],
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return Response.json({ error: `Groq API エラー: ${res.status} ${errText}` }, { status: 500 });
    }

    const json = await res.json();
    const text = json.choices?.[0]?.message?.content;
    if (!text) return Response.json({ error: 'AI から応答がありません' }, { status: 500 });

    const jsonStr = (text.match(/```json\s*([\s\S]*?)\s*```/) ||
                     text.match(/```\s*([\s\S]*?)\s*```/) ||
                     [null, text])[1] || text;

    const parsed = JSON.parse(jsonStr.trim());
    const items = (parsed.items || [])
      .filter(i => i.name && i.price > 0)
      .map(i => ({
        name: String(i.name),
        price: Math.round(Number(i.price)),
        qty: Math.round(Number(i.qty)) || 1,
        isCoffee: isCoffeeItem(String(i.name)),
      }));

    return Response.json({
      storeName: parsed.storeName || '',
      purchaseDate: parsed.purchaseDate || today,
      items,
    });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
