import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, ExternalLink, Search, X } from 'lucide-react';
import { CHAPTERS } from './chapters';
import { CLASSIC_BOOKS, GLOSSARY, LEADING_WORDS, SCENARIOS, SKILLS_CATALOG } from './atlasData';
import { REPO_ROOT, REVISION, VERSION } from './skillsSource';

const ATLAS_TABS = [
  { id: 'all', label: '全部检索' },
  { id: 'skills', label: '40 个技能' },
  { id: 'scenarios', label: '6 类场景' },
  { id: 'words', label: '12 引导词' },
  { id: 'books', label: '7 本经典著作' },
];

export function AtlasPanel({ onJump, onCloseModal }) {
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [bucketFilter, setBucketFilter] = useState('all');
  const q = query.trim().toLowerCase();

  const matchedSkills = useMemo(() => {
    return SKILLS_CATALOG.filter((s) => {
      if (bucketFilter !== 'all' && s.bucket !== bucketFilter) return false;
      if (!q) return true;
      return (
        s.id.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.bucket.toLowerCase().includes(q) ||
        s.invocation.toLowerCase().includes(q)
      );
    });
  }, [q, bucketFilter]);

  const matchedScenarios = useMemo(() => {
    if (!q) return SCENARIOS;
    return SCENARIOS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.when.toLowerCase().includes(q) ||
        s.note.toLowerCase().includes(q) ||
        s.route.some((r) => r.toLowerCase().includes(q))
    );
  }, [q]);

  const matchedWords = useMemo(() => {
    if (!q) return LEADING_WORDS;
    return LEADING_WORDS.filter(
      (w) =>
        w.word.toLowerCase().includes(q) ||
        w.zh.toLowerCase().includes(q) ||
        w.effect.toLowerCase().includes(q)
    );
  }, [q]);

  const matchedBooks = useMemo(() => {
    if (!q) return CLASSIC_BOOKS;
    return CLASSIC_BOOKS.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.zh.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.concepts.toLowerCase().includes(q)
    );
  }, [q]);

  const handleGo = (chapterId, sourcePath) => {
    onJump(chapterId, sourcePath);
    if (onCloseModal) onCloseModal();
  };

  return (
    <div>
      <div className="atlas-search-bar">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          aria-label="全局检索技能、场景、引导词或经典著作"
          className="atlas-search-input"
          placeholder="搜索技能名（如 wayfinder / tdd / retro）、场景、引导词或著作..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus={!!onCloseModal}
        />
      </div>

      <div className="lab-tabs" role="tablist" aria-label="速查图谱维度">
        {ATLAS_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`lab-tab${tab === t.id ? ' is-active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {(tab === 'all' || tab === 'skills') && (
        <section style={{ marginBottom: 22 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
            <h2 style={{ margin: 0, fontSize: 17 }}>技能目录（{matchedSkills.length} / 40）</h2>
            <div className="pill-row">
              {['all', 'engineering', 'productivity', 'in-progress', 'misc'].map((b) => (
                <button
                  key={b}
                  type="button"
                  className={`choice-btn${bucketFilter === b ? ' is-picked' : ''}`}
                  style={{ padding: '3px 9px', fontSize: 12 }}
                  onClick={() => setBucketFilter(b)}
                >
                  {b === 'all' ? '全部分桶' : b}
                </button>
              ))}
            </div>
          </div>
          <div className="atlas-list">
            {matchedSkills.map((sk) => (
              <button
                key={sk.id}
                type="button"
                className="atlas-item-btn"
                onClick={() => handleGo(sk.chapterId, sk.path)}
              >
                <div className="atlas-item-head">
                  <code>/{sk.id}</code>
                  <span className="tag-chip">{sk.bucket} · {sk.invocation}</span>
                </div>
                <span className="atlas-item-desc">{sk.summary}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {(tab === 'all' || tab === 'scenarios') && matchedScenarios.length > 0 && (
        <section style={{ marginBottom: 22 }}>
          <h2 style={{ margin: '0 0 10px', fontSize: 17 }}>开发现场路由（{matchedScenarios.length}）</h2>
          <div className="atlas-list">
            {matchedScenarios.map((sc) => (
              <button
                key={sc.id}
                type="button"
                className="atlas-item-btn"
                onClick={() => handleGo(sc.chapterId, sc.sourcePath)}
              >
                <strong>{sc.title}</strong>
                <span className="atlas-item-desc">{sc.route.join(' → ')}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {(tab === 'all' || tab === 'words') && matchedWords.length > 0 && (
        <section style={{ marginBottom: 22 }}>
          <h2 style={{ margin: '0 0 10px', fontSize: 17 }}>核心引导词（{matchedWords.length}）</h2>
          <div className="atlas-list">
            {matchedWords.map((w) => (
              <button
                key={w.word}
                type="button"
                className="atlas-item-btn"
                onClick={() => handleGo(w.chapterId, '')}
              >
                <div className="atlas-item-head">
                  <strong>{w.word} · {w.zh}</strong>
                  <span className="tag-chip">{w.origin}</span>
                </div>
                <span className="atlas-item-desc">{w.effect}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {(tab === 'all' || tab === 'books') && matchedBooks.length > 0 && (
        <section>
          <h2 style={{ margin: '0 0 10px', fontSize: 17 }}>经典工程著作出处（{matchedBooks.length}）</h2>
          <div className="atlas-list">
            {matchedBooks.map((b) => (
              <button
                key={b.title}
                type="button"
                className="atlas-item-btn"
                onClick={() => handleGo(b.chapterId, '')}
              >
                <strong>{b.zh}（{b.title}）</strong>
                <span className="atlas-item-desc">{b.author} · {b.concepts}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export function AtlasModal({ open, onClose, onJump }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    else if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const handleClose = () => {
      d.returnValue = '';
      onClose();
    };
    d.addEventListener('close', handleClose);

    let cleanupFallback = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const onClick = (event) => {
        if (event.target !== d) return;
        const rect = d.getBoundingClientRect();
        const isInside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isInside) d.close();
      };
      d.addEventListener('click', onClick);
      cleanupFallback = () => d.removeEventListener('click', onClick);
    }
    return () => {
      d.removeEventListener('close', handleClose);
      cleanupFallback();
    };
  }, [onClose]);

  return (
    <dialog ref={ref} className="atlas-dialog" closedby="any" aria-label="五维速查图谱">
      <div className="illus-dialog-bar">
        <span>五维全景速查图谱（Cmd+K）</span>
        <button type="button" className="icon-close-btn" onClick={onClose} aria-label="关闭速查图谱">
          <X size={16} />
        </button>
      </div>
      <div className="atlas-dialog-inner">
        <AtlasPanel onJump={onJump} onCloseModal={onClose} />
      </div>
    </dialog>
  );
}

export function GlossaryView({ initialFilter = '' }) {
  const [filter, setFilter] = useState(initialFilter);

  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter]);

  const list = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return GLOSSARY;
    return GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.zh.toLowerCase().includes(q) ||
        g.def.toLowerCase().includes(q)
    );
  }, [filter]);

  return (
    <div className="view-page">
      <h1>术语与引导词词典</h1>
      <p className="view-sub">收录全书 28 个核心工程术语与引导词；正文首次出现均可直接点开释义。</p>
      <div className="atlas-search-bar">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          aria-label="筛选术语"
          className="atlas-search-input"
          placeholder="输入英文或中文关键词筛选..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      <div className="atlas-list">
        {list.map((g) => (
          <div key={g.term} className="info-card">
            <div className="atlas-item-head" style={{ marginBottom: 6 }}>
              <strong>{g.term}</strong>
              <span className="tag-chip">{g.zh}</span>
            </div>
            <p>{g.def}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewVaultView({ saved, onSelectChapter, onExportNotes }) {
  const progress = saved.progress || {};
  const notes = saved.notes || {};
  const doneCount = Object.keys(progress).length;

  return (
    <div className="view-page">
      <h1>学习进度、笔记与提示词库</h1>
      <p className="view-sub">
        所有进度与笔记均存在你的浏览器本地（<code>grillme-book-v1</code>），离线打开单文件版同样保留。
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 22 }}>
        <span className="badge-full">已打卡 {doneCount} / {CHAPTERS.length} 章</span>
        <button type="button" className="btn-primary" onClick={onExportNotes}>
          <Download size={15} aria-hidden="true" />
          <span>导出全部笔记为 Markdown</span>
        </button>
      </div>

      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22 }}>各章复习状态与实战提示词</h2>
      <div className="atlas-list" style={{ marginTop: 12 }}>
        {CHAPTERS.map((ch) => {
          const p = progress[ch.id];
          const n = (notes[ch.id] || '').trim();
          return (
            <div key={ch.id} className="info-card">
              <div className="atlas-item-head" style={{ marginBottom: 6 }}>
                <strong>{ch.num} · {ch.title}</strong>
                <span className="tag-chip">{p ? `已打卡第 ${(p.stage || 0) + 1} 轮` : '未打卡'}</span>
              </div>
              {ch.execCard?.prompt && (
                <pre className="prompt-code" style={{ background: 'var(--panel)', padding: 8, borderRadius: 6, marginBottom: 8 }}>
                  {ch.execCard.prompt}
                </pre>
              )}
              {n && (
                <p style={{ marginBottom: 8, color: 'var(--ink)' }}>
                  <strong>我的笔记：</strong>{n}
                </p>
              )}
              <button
                type="button"
                className="btn-secondary"
                style={{ padding: '5px 10px', fontSize: 12.5 }}
                onClick={() => onSelectChapter(ch.id)}
              >
                打开本章 →
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SourcesView() {
  return (
    <div className="view-page">
      <h1>版本快照、资料来源与许可说明</h1>
      <p className="view-sub">
        本书严格区分「固定仓库源码规范」「作者访谈与公开文章」「社区二手解读」与「本书教学推演」。
      </p>

      <section className="info-card" style={{ marginBottom: 18 }}>
        <h3>1. 固定源码快照</h3>
        <p style={{ marginTop: 6 }}>
          上游仓库：<a href="https://github.com/mattpocock/skills" target="_blank" rel="noreferrer">github.com/mattpocock/skills</a>（MIT License）<br />
          固定版本：<code>{VERSION}</code> · commit <a href={REPO_ROOT} target="_blank" rel="noreferrer"><code>{REVISION}</code></a>（2026-11-30）<br />
          收录范围：全部 27 个正式插件技能（20 Engineering + 7 Productivity）+ 9 个 Beta（<code>in-progress/</code>）+ 4 个冻结工具（<code>misc/</code>）+ <code>GLOSSARY.md</code>、<code>SCOPE.md</code>、<code>.out-of-scope/</code> 与 <code>.agents/adr/</code>。所有原始英文文件一字未改打包进本书，可在各章右侧面板逐行核对。
        </p>
      </section>

      <section className="info-card" style={{ marginBottom: 18 }}>
        <h3>2. 背景访谈与公开资料（本地 Cubby + X + AI Hero）</h3>
        <ul style={{ margin: '8px 0 0', paddingLeft: 20, fontSize: 14, color: 'var(--muted)' }}>
          <li><strong>The Pragmatic Engineer × Matt Pocock 96 分钟访谈</strong>（本地 Cubby 归档 <code>x:2100560279209979934</code>）：声乐教练转型历程、战术与战略编程、引导词（Leading Words）、《记忆碎片》驱动开发、TDD 反思与 150k 聪明区。</li>
          <li><strong>AI Engineer 演讲与六大失败模式解读</strong>（本地 Cubby 归档 <code>weibo:5292728204132909</code>）：设计概念、统一语言、跑在前灯前面、深模块与 DAG 看板。</li>
          <li><strong>Matt Pocock (`@mattpocockuk`) X 公开动态</strong>：2026 年 11 月实测核实关于 <code>cookout</code> 为何没上 <code>/wayfinder</code>（没有迷雾就不画地图）、CI 速度拖慢软件工厂以及长程 Agent 拆分边界的讨论。</li>
          <li><strong>AI Hero 官方更新日志与文章</strong>（<a href="https://www.aihero.dev/skills" target="_blank" rel="noreferrer">aihero.dev/skills</a>）：v1.0（63% Token 削减）至 v1.3（<code>/implement-spec</code>、<code>/pr</code>、<code>/retro</code>、<code>GLOSSARY.md</code>）完整演进脉络。</li>
        </ul>
      </section>

      <section className="info-card">
        <h3>3. 交互电子书系列（三部曲）</h3>
        <p style={{ marginTop: 6 }}>
          本书与以下两本中文源码交互读本采用同一套教学与离线单文件工程体系，可按兴趣互参：<br />
          • <a href="https://kiokku.github.io/ui-motion-book/" target="_blank" rel="noreferrer">《感知之书 · UI 动效交互读本》</a>（解读 Emil Kowalski 动效技能库）<br />
          • <a href="https://kiokku.github.io/pstackbook/" target="_blank" rel="noreferrer">《后厨之艺 · pstack 交互式读本》</a>（解读 Lauren Tan `@poteto` 的 `pstack` 工程系统）<br />
          • 本书：《拷问之书 · mattpocock/skills 交互式读本》（独立中文教学整理，非官方出版物）。
        </p>
      </section>
    </div>
  );
}
