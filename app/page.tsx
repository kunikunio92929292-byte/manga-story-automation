"use client";

import { useState } from "react";

const initialTasks = [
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

  const visibleTasks = tasks.filter((task) => filter === "すべて" || task.format === filter);
  const completed = tasks.filter((task) => task.status === "完了").length;

  function updateStatus(index: number, status: string) {
    setTasks((current) =>
      current.map((task) => task.title === visibleTasks[index].title ? { ...task, status } : task)
    );
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">M</span><div><strong>Manga Studio</strong><small>VIDEO WORKSPACE</small></div></div>
        <div className="nav-label">WORKSPACE</div>
        <a className="nav-item active" href="#"><span>▦</span> ダッシュボード</a>
        <a className="nav-item" href="#projects"><span>▤</span> 作品・シリーズ</a>
        <a className="nav-item" href="#videos"><span>▶</span> 動画制作</a>
        <a className="nav-item" href="#settings"><span>⚙</span> 設定</a>
        <div className="sidebar-bottom"><div className="status-dot" /> 開発モード <span className="version">v0.1.0</span></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><div className="breadcrumb">ワークスペース <span>/</span> ダッシュボード</div><div className="top-actions"><span className="language">日本語</span><div className="avatar">M</div></div></header>
        <div className="content">
          <div className="page-heading"><div><p className="eyebrow">YOUR CREATOR WORKSPACE</p><h1>おかえりなさい</h1><p className="subheading">漫画解説動画の制作状況を管理しましょう。</p></div><button className="primary-button" onClick={() => document.getElementById("videos")?.scrollIntoView({ behavior: "smooth" })}>＋ 制作予定を見る</button></div>

          <div className="notice"><span className="notice-icon">✦</span><div><strong>日本語チャンネルとして制作を開始します</strong><p>最初の作品は NARUTO。将来の多言語展開にも対応できる構成で開発します。</p></div><span className="notice-tag">INITIAL SETUP</span></div>

          <div className="stats-grid">
            <article className="stat-card"><div className="stat-label">制作予定</div><div className="stat-value">{tasks.length}<small> 本</small></div><div className="stat-foot">初回テスト動画</div></article>
            <article className="stat-card"><div className="stat-label">完成</div><div className="stat-value">{completed}<small> 本</small></div><div className="stat-foot">ステータスで進捗を更新</div></article>
            <article className="stat-card"><div className="stat-label">対象作品</div><div className="stat-value">1<small> 作品</small></div><div className="stat-foot">NARUTO</div></article>
            <article className="stat-card"><div className="stat-label">自動化ステータス</div><div className="stat-value status-text">準備中</div><div className="stat-foot">機能を順次追加します</div></article>
          </div>

          <section className="panel" id="projects">
            <div className="section-heading"><div><p className="eyebrow">CURRENT PROJECT</p><h2>作品・シリーズ</h2></div><span className="pill">進行中</span></div>
            <div className="project-card"><div className="project-art"><span>N</span></div><div className="project-info"><h3>NARUTO -ナルト-</h3><p>ストーリー解説・伏線考察</p><div className="project-meta"><span>言語：日本語</span><span>Shorts：各話45〜60秒</span><span>長尺：5話ごと</span></div></div><div className="project-count"><strong>6</strong><small>初回制作本数</small></div></div>
          </section>

          <section className="panel" id="videos">
            <div className="section-heading"><div><p className="eyebrow">PRODUCTION QUEUE</p><h2>初回テスト動画</h2><p className="section-description">第1〜5話のShortsと、5話分のまとめ動画</p></div><div className="filters">{["すべて", "Shorts", "長尺"].map((item) => <button key={item} className={filter === item ? "filter active-filter" : "filter"} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
            <div className="task-list">{visibleTasks.map((task, index) => <div className="task-row" key={task.title}><div className="task-type">{task.format === "Shorts" ? "S" : "L"}</div><div className="task-name"><strong>{task.title}</strong><small>{task.duration}</small></div><span className={task.format === "Shorts" ? "format-tag short-tag" : "format-tag long-tag"}>{task.format}</span><select aria-label={task.title + "のステータス"} value={task.status} onChange={(event) => updateStatus(index, event.target.value)}><option>未着手</option><option>企画</option><option>台本作成中</option><option>確認待ち</option><option>編集待ち</option><option>完了</option></select></div>)}</div>
          </section>

          <section className="bottom-grid" id="settings"><div className="mini-panel"><p className="eyebrow">NEXT MILESTONE</p><h3>台本生成機能を追加</h3><p>動画ごとの構成・ナレーション原稿を作成し、確認・修正できるようにします。</p><span className="coming-soon">COMING NEXT</span></div><div className="mini-panel"><p className="eyebrow">SAFE CONTENT POLICY</p><h3>権利確認を制作フローに組み込み</h3><p>公式漫画コマ・アニメ映像・音源に依存しない、独自解説とオリジナル図解を基本にします。</p><span className="coming-soon">REVIEW REQUIRED</span></div></section>
          <footer>© 2026 Manga Studio <span>動画の公開前には内容・権利面の確認が必要です。</span></footer>
        </div>
      </section>
    </main>
  );
}
