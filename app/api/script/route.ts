import { NextResponse } from "next/server";

export const runtime = "nodejs";

type RequestBody = {
  title?: string;
  format?: "Shorts" | "長尺";
  duration?: string;
  notes?: string;
  angle?: string;
  language?: string;
};

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY が設定されていません。Vercelの Settings → Environment Variables で登録してください。" },
      { status: 503 },
    );
  }

  let body: RequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "リクエスト内容を読み取れませんでした。" }, { status: 400 });
  }

  const title = body.title?.trim();
  if (!title || !["Shorts", "長尺"].includes(body.format ?? "")) {
    return NextResponse.json({ error: "動画と形式を選択してください。" }, { status: 400 });
  }

  const format = body.format!;
  const duration = body.duration || (format === "Shorts" ? "45〜60秒" : "8〜15分");
  const notes = (body.notes || "").slice(0, 10000);
  const angle = body.angle || "ストーリー解説＋独自考察";
  const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

  const instructions = [
    "あなたは日本語の漫画解説YouTubeチャンネルの構成作家です。",
    "原作の文章・台詞を再現したり、長い引用をしたりせず、独自の表現で解説してください。",
    "漫画のコマやアニメ映像を見せる前提にせず、オリジナルのナレーションとして成立させてください。",
    "事実と考察を混同しないでください。確証のない内容は『考察』と明示し、知らない事実や出来事を捏造しないでください。",
    "ユーザーのメモがある場合は、それを優先して構成し、メモにない細部を断定しないでください。",
    "冒頭は視聴者の興味を引く短いフックにし、最後は自然な締めにしてください。",
    "見出し・場面転換・ナレーション本文を分け、読み上げやすい自然な日本語にしてください。",
  ].join("\n");

  const task = format === "Shorts"
    ? "45〜60秒の縦型Shorts用。目安は日本語で約220〜300文字。冒頭フック→要点の解説→独自の見どころ/考察→締め。"
    : "8〜15分の横型動画用。導入、前提整理、出来事の流れ、重要人物・テーマの解説、独自考察、まとめの順で、十分な密度を持たせた章立て台本。";

  const userPrompt = [
    `対象作品：NARUTO -ナルト-\n動画：${title}\n形式：${format}（${duration}）\n方向性：${angle}\n言語：${body.language || "日本語"}`,
    `制作条件：${task}`,
    notes ? `ユーザー提供メモ（この内容を事実確認の基準にする）：\n${notes}` : "補足メモはありません。作品知識に自信がない具体的な出来事・台詞・設定は断定せず、最後に要確認事項を箇条書きで示してください。",
    "出力はそのまま編集できる台本本文にしてください。最後に『編集・事実確認メモ』を短く付けてください。",
  ].join("\n\n");

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: instructions },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      const message = data?.error?.message || "OpenAI APIでエラーが発生しました。";
      return NextResponse.json({ error: message }, { status: response.status });
    }

    const script = data?.choices?.[0]?.message?.content;
    if (typeof script !== "string" || !script.trim()) {
      return NextResponse.json({ error: "台本を受け取れませんでした。もう一度お試しください。" }, { status: 502 });
    }
    return NextResponse.json({ script: script.trim() });
  } catch {
    return NextResponse.json({ error: "AIサービスへの接続に失敗しました。時間をおいて再度お試しください。" }, { status: 502 });
  }
}
