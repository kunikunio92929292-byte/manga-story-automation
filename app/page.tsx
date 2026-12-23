"use client";

import { useMemo, useState } from "react";

type Task = { title: string; format: "Shorts" | "長尺"; status: string; duration: string };
const initialTasks: Task[] = [
  { title: "NARUTO 第1話 Shorts", format: "Shorts", status: "企画", duration: "45〜60秒" },
  { title: "NARUTO 第2話 Shorts", format: "Shorts", status: "未着手", duration: "45〜60秒" },
  { title: "NARUTO 第3話 Shorts", format: "Shorts", status: "未着手", duration: "45〜60秒" },
  { title: "NARUTO 第4話 Shorts", format: "Shorts", status: "未着手", duration: "45〜60秒" },
  { title: "NARUTO 第5話 Shorts", format: "Shorts", status: "未着手", duration: "45〜60秒" },
  { title: "NARUTO 第1〜5話まとめ", format: "長尺", status: "未着手", duration: "8〜15分" },
];

export default function Home() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("すべて");
  const [selectedTitle, setSelectedTitle] = useState(initialTasks[0].title);
  const [notes, setNotes] = useState("");
  const [angle, setAngle] = useState("ストーリー解説＋独自考察");
  const [script, setScript] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [generatedFor, setGeneratedFor] = useState("");

  const selectedTask = useMemo(() => tasks.find((task) => task.title === selectedTitle) ?? tasks[0], [tasks, selectedTitle]);
  const visibleTasks = tasks.filter((task) => filter === "すべて" || task.format === filter);
  const completed = tasks.filter((task) => task.status === "完了").length;

  function updateStatus(title: string, status: string) {
    setTasks((current) => current.map((task) => task.title === title ? { ...task, status } : task));
  }

  async function generateScript() {
    setLoading(true);
    setError("");
    setScript("");
    setGeneratedFor(selectedTitle);
    try {
      const response = await fetch("/api/script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: selectedTitle, format: selectedTask.format, duration: selectedTask.duration, notes, angle, language: "日本語" }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "台本の生成に失敗しました。");
      setScript(data.script);
      updateStatus(selectedTitle, "確認待ち");
    } catch (e) {
      setError(e instanceof Error ? e.message : "予期しないエラーが発生しました。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">M</span><div><strong>Manga Studio</strong><small>VIDEO WORKSPACE</small></div></div>
        <div className="nav-label">WORKSPACE</div>
        <a className="nav-item active" href="#"><span>▦</span> ダッシュボード</a>
        <a className="nav-item" href="#projects"><span>▤</span> 作品・シリーズ</a>
        <a className="nav-item" href="#videos"><span>▶</span> 動画制作</a>
        <a className="nav-item" href="#script-generator"><span>✎</span> AI台本生成</a>
        <a className="nav-item" href="#settings"><span>⚙</span> 設定</a>
        <div className="sidebar-bottom"><div className="status-dot" /> 開発モード <span className="version">v0.2.0</span></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><div className="breadcrumb">ワークスペース <span>/</span> ダッシュボード</div><div className="top-actions"><span className="language">日本語</span><div className="avatar">M</div></div></header>
        <div className="content">
          <div className="page-heading"><div><p className="eyebrow">YOUR CREATOR WORKSPACE</p><h1>おかえりなさい</h1><p className="subheading">漫画解説動画の制作状況を管理しましょう。</p></div><button className="primary-button" onClick={() => document.getElementById("script-generator")?.scrollIntoView({ behavior: "smooth" })}>✦ AIで台本を作る</button></div>

          <div className="notice"><span className="notice-icon">✦</span><div><strong>日本語チャンネルとして制作を開始します</strong><p>最初の作品は NARUTO。将来の多言語展開にも対応できる構成で開発します。</p></div><span className="notice-tag">INITIAL SETUP</span></div>

          <div className="stats-grid">
            <article className="stat-card"><div className="stat-label">制作予定</div><div className="stat-value">{tasks.length}<small> 本</small></div><div className="stat-foot">初回テスト動画</div></article>
            <article className="stat-card"><div className="stat-label">確認待ち・完成</div><div className="stat-value">{completed}<small> 本</small></div><div className="stat-foot">公開前に内容を確認</div></article>
            <article className="stat-card"><div className="stat-label">対象作品</div><div className="stat-value">1<small> 作品</small></div><div className="stat-foot">NARUTO</div></article>
            <article className="stat-card"><div className="stat-label">自動化ステータス</div><div className="stat-value status-text">台本生成対応</div><div className="stat-foot">音声・動画生成は次の段階</div></article>
          </div>

          <section className="panel" id="projects">
            <div className="section-heading"><div><p className="eyebrow">CURRENT PROJECT</p><h2>作品・シリーズ</h2></div><span className="pill">進行中</span></div>
            <div className="project-card"><div className="project-art"><span>N</span></div><div className="project-info"><h3>NARUTO -ナルト-</h3><p>ストーリー解説・伏線考察</p><div className="project-meta"><span>言語：日本語</span><span>Shorts：各話45〜60秒</span><span>長尺：5話ごと</span></div></div><div className="project-count"><strong>6</strong><small>初回制作本数</small></div></div>
          </section>

          <section className="panel" id="script-generator">
            <div className="section-heading"><div><p className="eyebrow">AI SCRIPT WRITER</p><h2>AI台本生成</h2><p className="section-description">動画を選び、補足情報を入力して台本を作成します。</p></div><span className="pill">NEW FEATURE</span></div>
            <div className="generator-grid">
              <div className="generator-fields">
                <label className="field-label">制作する動画</label>
                <select className="field-control" value={selectedTitle} onChange={(e) => { setSelectedTitle(e.target.value); setScript(""); setError(""); }}>
                  {tasks.map((task) => <option key={task.title} value={task.title}>{task.title}（{task.duration}）</option>)}
                </select>
                <label className="field-label">解説の方向性</label>
                <select className="field-control" value={angle} onChange={(e) => setAngle(e.target.value)}>
                  <option>ストーリー解説＋独自考察</option><option>初心者向けストーリー整理</option><option>伏線・キャラクター考察</option><option>次回への注目ポイント</option>
                </select>
                <label className="field-label">あらすじ・事実確認用メモ（任意）</label>
                <textarea className="field-control notes-area" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="この話で起きた出来事、登場人物、必ず触れたいポイントなど。原作の文章をそのまま貼るのではなく、要点を自分の言葉で入力してください。" />
                <button className="primary-button generate-button" onClick={generateScript} disabled={loading}>{loading ? "台本を生成中…" : "✦ 台本を生成する"}</button>
                <p className="helper-text">生成した台本はこの画面上で編集できます。内容・原作との整合性を確認してから使用してください。</p>
                {error && <p className="error-message">{error}</p>}
              </div>
              <div className="script-output">
                <div className="output-heading"><strong>生成された台本</strong><span>{script ? "編集可能" : "まだ台本はありません"}</span></div>
                <textarea className="field-control output-area" value={script} onChange={(e) => setScript(e.target.value)} placeholder="生成した台本がここに表示されます。生成後は自由に修正できます。" />
                {script && <div className="output-actions"><button className="secondary-button" onClick={() => navigator.clipboard.writeText(script)}>台本をコピー</button><span>{script.length.toLocaleString()} 文字</span></div>}
                {generatedFor && script && <p className="helper-text">対象：{generatedFor}（保存はまだ行われません）</p>}
              </div>
            </div>
          </section>

          <section className="panel" id="videos">
            <div className="section-heading"><div><p className="eyebrow">PRODUCTION QUEUE</p><h2>初回テスト動画</h2><p className="section-description">第1〜5話のShortsと、5話分のまとめ動画</p></div><div className="filters">{["すべて", "Shorts", "長尺"].map((item) => <button key={item} className={filter === item ? "filter active-filter" : "filter"} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
            <div className="task-list">{visibleTasks.map((task) => <div className="task-row" key={task.title}><div className="task-type">{task.format === "Shorts" ? "S" : "L"}</div><div className="task-name"><strong>{task.title}</strong><small>{task.duration}</small></div><span className={task.format === "Shorts" ? "format-tag short-tag" : "format-tag long-tag"}>{task.format}</span><select aria-label={task.title + "のステータス"} value={task.status} onChange={(event) => updateStatus(task.title, event.target.value)}><option>未着手</option><option>企画</option><option>台本作成中</option><option>確認待ち</option><option>編集待ち</option><option>完了</option></select><button className="text-button" onClick={() => { setSelectedTitle(task.title); document.getElementById("script-generator")?.scrollIntoView({ behavior: "smooth" }); }}>台本作成</button></div>)}</div>
          </section>

          <section className="bottom-grid" id="settings"><div className="mini-panel"><p className="eyebrow">NEXT MILESTONE</p><h3>AIナレーション・字幕生成</h3><p>台本を音声に変換し、字幕とタイミングを自動で作成します。</p><span className="coming-soon">COMING NEXT</span></div><div className="mini-panel"><p className="eyebrow">SAFE CONTENT POLICY</p><h3>権利確認を制作フローに組み込み</h3><p>公式漫画コマ・アニメ映像・音源に依存しない、独自解説とオリジナル図解を基本にします。</p><span className="coming-soon">REVIEW REQUIRED</span></div></section>
          <footer>© 2026 Manga Studio <span>台本は下書きです。公開前に事実・権利面の確認が必要です。</span></footer>
        </div>
      </section>
    </main>
  );
}
