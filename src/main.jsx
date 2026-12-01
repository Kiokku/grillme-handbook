import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, PanelLeftClose, PanelLeftOpen, Search, SlidersHorizontal, X } from 'lucide-react';
import { AtelierIcon, BrandMark, PART_ICONS } from './Icons';
import Prologue from './Prologue';
import ChapterView from './ChapterView';
import { AtlasModal, AtlasPanel, GlossaryView, ReviewVaultView, SourcesView } from './Views';
import { CHAPTERS, PARTS, getChapterById } from './chapters';
import './styles.css';

const STORAGE_KEY = 'grillme-book-v1';
const INTERVALS = [1, 3, 7, 14];

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function parseHash() {
  const raw = (window.location.hash || '').replace(/^#\/?/, '');
  if (!raw || raw === 'prologue') return { view: 'prologue', id: null };
  if (['atlas', 'glossary', 'review', 'sources'].includes(raw)) return { view: raw, id: null };
  const ch = CHAPTERS.find((c) => c.id === raw);
  if (ch) return { view: 'chapter', id: ch.id };
  return { view: 'prologue', id: null };
}

function App() {
  const [saved, setSaved] = useState(loadSaved);
  const [route, setRoute] = useState(parseHash);
  const [forcedSourcePath, setForcedSourcePath] = useState('');
  const [glossaryFilter, setGlossaryFilter] = useState('');
  const [atlasOpen, setAtlasOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(() => saved.sidebarOpen !== false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [stillMode, setStillMode] = useState(() => !!saved.stillMode);
  const [readMode, setReadMode] = useState(() => saved.readMode || 'deep');
  const [navSearch, setNavSearch] = useState('');
  const mobileDialogRef = useRef(null);

  const persist = useCallback((patch) => {
    setSaved((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // storage unavailable
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setAtlasOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const d = mobileDialogRef.current;
    if (!d) return;
    if (mobileNavOpen && !d.open) d.showModal();
    else if (!mobileNavOpen && d.open) d.close();
  }, [mobileNavOpen]);

  useEffect(() => {
    const d = mobileDialogRef.current;
    if (!d) return;
    const onClose = () => {
      d.returnValue = '';
      setMobileNavOpen(false);
    };
    d.addEventListener('close', onClose);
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
      d.removeEventListener('close', onClose);
      cleanupFallback();
    };
  }, []);

  const navigate = useCallback((view, arg) => {
    setMobileNavOpen(false);
    if (view === 'chapter') {
      setForcedSourcePath('');
      window.location.hash = `#/${arg}`;
      setRoute({ view: 'chapter', id: arg });
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    if (view === 'glossary' && typeof arg === 'string') {
      setGlossaryFilter(arg);
    } else if (view === 'glossary') {
      setGlossaryFilter('');
    }
    window.location.hash = `#/${view}`;
    setRoute({ view, id: null });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const jumpToChapter = useCallback((chapterId, sourcePath = '') => {
    setMobileNavOpen(false);
    if (chapterId === 'prologue') {
      navigate('prologue');
      return;
    }
    setForcedSourcePath(sourcePath || '');
    window.location.hash = `#/${chapterId}`;
    setRoute({ view: 'chapter', id: chapterId });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [navigate]);

  const toggleSidebar = () => {
    setSidebarOpen((v) => {
      persist({ sidebarOpen: !v });
      return !v;
    });
  };

  const toggleStill = () => {
    setStillMode((v) => {
      persist({ stillMode: !v });
      return !v;
    });
  };

  const changeReadMode = (m) => {
    setReadMode(m);
    persist({ readMode: m });
  };

  const changeNote = (chapterId, val) => {
    const notes = { ...(saved.notes || {}), [chapterId]: val };
    persist({ notes });
  };

  const markPracticed = (chapterId) => {
    const prev = saved.progress?.[chapterId];
    const nextStage = prev ? Math.min((prev.stage || 0) + 1, INTERVALS.length - 1) : 0;
    const days = INTERVALS[nextStage];
    const progress = {
      ...(saved.progress || {}),
      [chapterId]: {
        stage: nextStage,
        lastAt: Date.now(),
        nextReviewAt: Date.now() + days * 86400000,
      },
    };
    persist({ progress });
  };

  const exportNotes = () => {
    const lines = ['# 《追问之艺 · mattpocock/skills 交互式读本》学习笔记', ''];
    for (const ch of CHAPTERS) {
      const txt = (saved.notes?.[ch.id] || '').trim();
      if (txt) {
        lines.push(`## 第 ${ch.num} 章 · ${ch.title} (${ch.skillsTag})`, '', txt, '');
      }
    }
    if (lines.length === 2) lines.push('（暂无已保存笔记）');
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'grillme-handbook-notes.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const completedIds = useMemo(() => Object.keys(saved.progress || {}), [saved.progress]);

  const filteredChapters = useMemo(() => {
    const q = navSearch.trim().toLowerCase();
    if (!q) return null;
    return CHAPTERS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.en.toLowerCase().includes(q) ||
        c.skillsTag.toLowerCase().includes(q) ||
        c.num.includes(q)
    );
  }, [navSearch]);

  const currentChapter = route.view === 'chapter' ? getChapterById(route.id) : null;

  const breadcrumb = useMemo(() => {
    if (route.view === 'prologue') return '序章 · 5 分钟全景与路线';
    if (route.view === 'atlas') return '40 技能五维速查图谱';
    if (route.view === 'glossary') return '术语与引导词词典';
    if (route.view === 'review') return '复习、笔记与提示词库';
    if (route.view === 'sources') return '版本快照与资料来源';
    if (currentChapter) return `第 ${currentChapter.num} 章 · ${currentChapter.title}`;
    return '追问之艺';
  }, [route.view, currentChapter]);

  const renderNavBody = () => (
    <>
      <button type="button" className="sidebar-brand" onClick={() => navigate('prologue')}>
        <BrandMark size={30} />
        <span className="brand-text">
          <span className="brand-title">追问之艺</span>
          <span className="brand-sub">mattpocock/skills · v1.3.2</span>
        </span>
      </button>

      <div className="sidebar-search-wrap">
        <input
          type="search"
          aria-label="筛选章节目录"
          className="sidebar-search"
          placeholder="筛选章节或 /skill..."
          value={navSearch}
          onChange={(e) => setNavSearch(e.target.value)}
        />
      </div>

      <nav className="sidebar-nav" aria-label="全书章节导航">
        <button
          type="button"
          className={`nav-item${route.view === 'prologue' ? ' is-active' : ''}`}
          onClick={() => navigate('prologue')}
        >
          <span className="nav-item-top">
            <span className="nav-num">00</span>
            <span>封面与序章 · 5 分钟全景</span>
          </span>
          <span className="nav-skill-sub">/ask-matt · 全景分诊</span>
        </button>

        {filteredChapters ? (
          filteredChapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              className={`nav-item${route.view === 'chapter' && route.id === ch.id ? ' is-active' : ''}`}
              onClick={() => jumpToChapter(ch.id)}
            >
              <span className="nav-item-top">
                <span className="nav-num">{ch.num}</span>
                <span>{ch.title}</span>
                {completedIds.includes(ch.id) && <span className="nav-done-dot" aria-label="已练习">✓</span>}
              </span>
              <span className="nav-skill-sub">{ch.skillsTag}</span>
            </button>
          ))
        ) : (
          PARTS.map((part) => (
            <div key={part.id}>
              <div className="nav-part-head">
                <AtelierIcon name={PART_ICONS[part.id]} size={13} />
                <span>{part.label}</span>
              </div>
              {CHAPTERS.filter((c) => c.part === part.id).map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  className={`nav-item${route.view === 'chapter' && route.id === ch.id ? ' is-active' : ''}`}
                  onClick={() => jumpToChapter(ch.id)}
                >
                  <span className="nav-item-top">
                    <span className="nav-num">{ch.num}</span>
                    <span>{ch.title}</span>
                    {completedIds.includes(ch.id) && <span className="nav-done-dot" aria-label="已练习">✓</span>}
                  </span>
                  <span className="nav-skill-sub">{ch.skillsTag}</span>
                </button>
              ))}
            </div>
          ))
        )}
      </nav>

      <div className="sidebar-foot">
        <div className="foot-progress-row">
          <span>练习进度</span>
          <strong>{completedIds.length} / {CHAPTERS.length}</strong>
        </div>
        <div className="foot-links">
          <button
            type="button"
            className={`foot-btn${route.view === 'atlas' ? ' is-active' : ''}`}
            onClick={() => navigate('atlas')}
          >
            速查图谱
          </button>
          <button
            type="button"
            className={`foot-btn${route.view === 'glossary' ? ' is-active' : ''}`}
            onClick={() => navigate('glossary')}
          >
            术语词典
          </button>
          <button
            type="button"
            className={`foot-btn${route.view === 'review' ? ' is-active' : ''}`}
            onClick={() => navigate('review')}
          >
            复习与笔记
          </button>
          <button
            type="button"
            className={`foot-btn${route.view === 'sources' ? ' is-active' : ''}`}
            onClick={() => navigate('sources')}
          >
            版本与来源
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div className={`app-shell${sidebarOpen ? '' : ' sidebar-collapsed'}${stillMode ? ' is-still' : ''}`}>
      <aside className="sidebar" aria-label="桌面侧边目录">
        {renderNavBody()}
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="icon-btn desktop-sidebar-btn"
              onClick={toggleSidebar}
              aria-label={sidebarOpen ? '收起目录栏' : '展开目录栏'}
            >
              {sidebarOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
            </button>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileNavOpen(true)}
              aria-label="打开目录"
            >
              <Menu size={16} />
            </button>
            <span className="topbar-crumb">{breadcrumb}</span>
          </div>

          <div className="topbar-right">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setAtlasOpen(true)}
            >
              <Search size={14} aria-hidden="true" />
              <span>速查图谱</span>
              <span className="kbd-hint" aria-hidden="true">⌘K</span>
            </button>
            <button
              type="button"
              className={`icon-btn${stillMode ? ' is-on' : ''}`}
              aria-pressed={stillMode}
              onClick={toggleStill}
              title="切换减少动态效果"
            >
              <SlidersHorizontal size={14} aria-hidden="true" />
              <span>{stillMode ? '静止模式' : '减弱动效'}</span>
            </button>
          </div>
        </header>

        <main>
          {route.view === 'prologue' && (
            <Prologue
              onSelectChapter={jumpToChapter}
              onNavigate={navigate}
              onOpenAtlas={() => setAtlasOpen(true)}
            />
          )}
          {route.view === 'chapter' && currentChapter && (
            <ChapterView
              key={currentChapter.id}
              chapter={currentChapter}
              forcedSourcePath={forcedSourcePath}
              onClearForcedPath={() => setForcedSourcePath('')}
              onSelectChapter={jumpToChapter}
              onNavigate={navigate}
              readMode={readMode}
              onToggleReadMode={changeReadMode}
              note={saved.notes?.[currentChapter.id] || ''}
              onChangeNote={changeNote}
              progress={saved.progress?.[currentChapter.id]}
              onMarkPracticed={markPracticed}
            />
          )}
          {route.view === 'atlas' && (
            <div className="view-page">
              <h1>40 技能五维速查图谱</h1>
              <p className="view-sub">覆盖全部 27 个正式插件技能、9 个 Beta、4 个冻结工具、6 类开发现场、12 个核心引导词与 7 本经典软件工程著作。</p>
              <AtlasPanel onJump={jumpToChapter} />
            </div>
          )}
          {route.view === 'glossary' && <GlossaryView initialFilter={glossaryFilter} />}
          {route.view === 'review' && (
            <ReviewVaultView
              saved={saved}
              onSelectChapter={jumpToChapter}
              onExportNotes={exportNotes}
            />
          )}
          {route.view === 'sources' && <SourcesView />}
        </main>
      </div>

      <dialog ref={mobileDialogRef} className="mobile-nav-dialog" closedby="any" aria-label="移动目录导航">
        <div className="illus-dialog-bar">
          <span>全书目录</span>
          <button
            type="button"
            className="icon-close-btn"
            onClick={() => setMobileNavOpen(false)}
            aria-label="关闭目录"
          >
            <X size={16} />
          </button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          {renderNavBody()}
        </div>
      </dialog>

      <AtlasModal open={atlasOpen} onClose={() => setAtlasOpen(false)} onJump={jumpToChapter} />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
