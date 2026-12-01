import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink } from 'lucide-react';
import { AtelierIcon } from './Icons';
import GlossaryText from './GlossaryText';
import ChapterLab from './Labs';
import IllustrationFigure from './IllustrationFigure';
import SourceDrawer from './SourceDrawer';
import { CHAPTERS } from './chapters';
import { REPO_ROOT } from './skillsSource';

const INTERVAL_DAYS = [1, 3, 7, 14];

export default function ChapterView({
  chapter,
  forcedSourcePath,
  onClearForcedPath,
  onSelectChapter,
  onNavigate,
  readMode,
  onToggleReadMode,
  note,
  onChangeNote,
  progress,
  onMarkPracticed,
}) {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [revealedRecalls, setRevealedRecalls] = useState({});

  const idx = CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prevCh = idx > 0 ? CHAPTERS[idx - 1] : null;
  const nextCh = idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;

  useEffect(() => {
    const urls = [nextCh?.illustration?.src, prevCh?.illustration?.src].filter(Boolean);
    if (!urls.length) return;
    const preload = () => {
      for (const u of urls) {
        const img = new Image();
        img.decoding = 'async';
        img.src = u;
      }
    };
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(preload, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(preload, 350);
    return () => clearTimeout(t);
  }, [prevCh?.illustration?.src, nextCh?.illustration?.src]);

  const seenTerms = useMemo(() => new Set(), [chapter.id, readMode]);

  const copyExecPrompt = () => {
    if (!chapter.execCard?.prompt) return;
    navigator.clipboard?.writeText(chapter.execCard.prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1500);
  };

  const nextReviewLabel = useMemo(() => {
    if (!progress?.nextReviewAt) return null;
    const days = Math.max(0, Math.ceil((progress.nextReviewAt - Date.now()) / 86400000));
    const step = INTERVAL_DAYS[Math.min(progress.stage || 0, INTERVAL_DAYS.length - 1)];
    return days === 0 ? `今日到期复习（${step} 天节奏）` : `${days} 天后提示复习（${step} 天节奏）`;
  }, [progress]);

  return (
    <div className="chapter-layout">
      <article className="chapter-main">
        <header className="chapter-header">
          {chapter.illustration && (
            <IllustrationFigure
              key={chapter.illustration.src}
              variant="banner"
              src={chapter.illustration.src}
              alt={chapter.illustration.alt}
              caption={chapter.illustration.caption}
            />
          )}

          <div className="chapter-meta-top" style={{ marginTop: chapter.illustration ? 18 : 0 }}>
            <span className="chapter-num-label">CHAPTER {chapter.num}</span>
            <code className="chapter-skill-pill">{chapter.skillsTag}</code>
            <span className="badge-full">{chapter.level || '工程精读'}</span>
          </div>

          <h1 className="chapter-title">{chapter.title}</h1>
          <p className="chapter-en">{chapter.en}</p>
          <p className="chapter-lead">{chapter.lead}</p>

          <div className="chapter-toolbar-row">
            <span className="meta-muted">预计 {chapter.minutes} 分钟 · 含固定源码对照</span>
            <div className="mode-switch" role="group" aria-label="切换阅读深度">
              <button
                type="button"
                className={`mode-btn${readMode === 'deep' ? ' is-active' : ''}`}
                aria-pressed={readMode === 'deep'}
                onClick={() => onToggleReadMode('deep')}
              >
                精读模式
              </button>
              <button
                type="button"
                className={`mode-btn${readMode === 'quick' ? ' is-active' : ''}`}
                aria-pressed={readMode === 'quick'}
                onClick={() => onToggleReadMode('quick')}
              >
                30 秒速览
              </button>
            </div>
            <a
              href={`${REPO_ROOT}/${chapter.sources?.[0]?.path || 'README.md'}`}
              target="_blank"
              rel="noreferrer"
              className="meta-ext-link"
            >
              GitHub 原文 <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </header>

        <section className="goal-strip">
          <span className="mini-label">本章目标</span>
          <p>{chapter.goal}</p>
        </section>

        {chapter.execCard && (
          <section className="exec-card" aria-label="30 秒行动卡">
            <div className="exec-head">
              <AtelierIcon name="flame" size={16} />
              <h2>30 秒行动卡 · 什么时候用与 3 条硬规矩</h2>
            </div>
            <p className="exec-when">
              <strong>什么时候用：</strong>
              {chapter.execCard.when}
            </p>
            <ol className="exec-rules">
              {chapter.execCard.rules.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ol>
            <div className="exec-prompt-box">
              <div className="prompt-preview-head">
                <span className="mini-label">可直接复制的提示词</span>
                <button type="button" className="copy-mini-btn" onClick={copyExecPrompt}>
                  {copiedPrompt ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedPrompt ? '已复制' : '复制'}</span>
                </button>
              </div>
              <pre className="prompt-code">{chapter.execCard.prompt}</pre>
            </div>
            <div className="exec-skills">
              <span className="mini-label">关联文件：</span>
              <div className="pill-row">
                {chapter.execCard.skills.map((s) => (
                  <code key={s} className="pill-code">{s}</code>
                ))}
              </div>
            </div>
          </section>
        )}

        {readMode === 'quick' ? (
          <section className="quick-summary-box">
            <h3>速览要点导航</h3>
            <p>你正处于「30 秒速览」模式。上方行动卡浓缩了本章核心规矩，下方可直接动手做交互实验，或切回「精读模式」查看完整推导、对比表与自测题。</p>
            <ul className="quick-sec-list">
              {chapter.sections.map((sec) => (
                <li key={sec.id}>
                  <span className="source-pill-mini">{sec.badge}</span>
                  <strong>{sec.title}</strong>
                </li>
              ))}
            </ul>
            {chapter.labId && <ChapterLab labId={chapter.labId} />}
            <div className="quick-switch-cta">
              <button type="button" className="btn-primary" onClick={() => onToggleReadMode('deep')}>
                展开本章完整精读与合书自测 →
              </button>
            </div>
          </section>
        ) : (
          <div className="chapter-prose">
            <nav className="sec-map" aria-label="本章小节导航">
              {chapter.sections.map((sec, i) => (
                <a key={sec.id} href={`#${sec.id}`} className="sec-map-link">
                  <span>0{i + 1}</span>
                  {sec.title}
                </a>
              ))}
            </nav>

            {chapter.sections.slice(0, 2).map((sec) => (
              <section key={sec.id} id={sec.id} className="prose-sec">
                <div className="prose-sec-head">
                  <h2>{sec.title}</h2>
                  <span className="source-pill-mini">{sec.badge}</span>
                </div>
                {sec.paragraphs.map((p, pi) => (
                  <p key={pi}>
                    <GlossaryText text={p} onNavigate={onNavigate} seenSet={seenTerms} />
                  </p>
                ))}
              </section>
            ))}

            {chapter.labId && (
              <div className="lab-slot">
                <ChapterLab labId={chapter.labId} />
              </div>
            )}

            {chapter.sections.slice(2).map((sec) => (
              <section key={sec.id} id={sec.id} className="prose-sec">
                <div className="prose-sec-head">
                  <h2>{sec.title}</h2>
                  <span className="source-pill-mini">{sec.badge}</span>
                </div>
                {sec.paragraphs.map((p, pi) => (
                  <p key={pi}>
                    <GlossaryText text={p} onNavigate={onNavigate} seenSet={seenTerms} />
                  </p>
                ))}
              </section>
            ))}

            {chapter.table && (
              <section className="table-block">
                <p className="table-caption">{chapter.table.caption}</p>
                <div className="table-scroll" tabIndex={0} aria-label="横向滚动表格">
                  <table className="data-table">
                    <thead>
                      <tr>
                        {chapter.table.headers.map((h, i) => (
                          <th key={i} scope="col">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {chapter.table.rows.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => (
                            <td key={ci}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {chapter.recalls?.length > 0 && (
              <section className="recall-section" aria-label="合书自测">
                <h2>合书自测 · 3 道解释性回忆题</h2>
                <p className="meta-muted" style={{ marginTop: 0 }}>
                  先在脑中自己讲一遍理由，再点开参考答案对照——检索努力决定存储强度。
                </p>
                {chapter.recalls.map((item, rIdx) => {
                  const open = !!revealedRecalls[`${chapter.id}-${rIdx}`];
                  return (
                    <div key={rIdx} className="recall-item">
                      <p className="recall-q">Q{rIdx + 1}. {item.q}</p>
                      <p className="recall-hint">提示：{item.hint}</p>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() =>
                          setRevealedRecalls((prev) => ({
                            ...prev,
                            [`${chapter.id}-${rIdx}`]: !open,
                          }))
                        }
                      >
                        {open ? '收起参考答案' : '展开参考答案'}
                      </button>
                      {open && <div className="recall-ans">{item.a}</div>}
                    </div>
                  );
                })}
              </section>
            )}

            {chapter.mission && (
              <section className="mission-box" aria-label="在自己项目里试一下">
                <h2>在自己项目里试一下</h2>
                <p style={{ margin: 0 }}>{chapter.mission}</p>
              </section>
            )}
          </div>
        )}

        <section className="notes-box" aria-label="本章笔记与复习打卡">
          <h2>本章笔记与间隔复习</h2>
          <textarea
            className="notes-textarea"
            aria-label="本章学习笔记"
            placeholder="记下你准备在自己仓库里改动的接缝、术语或工作流调整（自动存在浏览器本地）..."
            value={note || ''}
            onChange={(e) => onChangeNote(chapter.id, e.target.value)}
          />
          <div className="notes-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onMarkPracticed(chapter.id)}
            >
              <Check size={15} aria-hidden="true" />
              <span>{progress ? '再打一次复习卡（推进间隔）' : '完成回忆 · 记录进度'}</span>
            </button>
            <span className="meta-muted">
              {nextReviewLabel || '尚未打卡（支持 1 / 3 / 7 / 14 天间隔复习）'}
            </span>
          </div>
        </section>

        <nav className="chapter-pager" aria-label="章节翻页">
          {prevCh ? (
            <button type="button" className="pager-btn" onClick={() => onSelectChapter(prevCh.id)}>
              <span className="pager-lbl"><ArrowLeft size={13} /> 上一章</span>
              <strong>{prevCh.num} · {prevCh.title}</strong>
            </button>
          ) : (
            <button type="button" className="pager-btn" onClick={() => onNavigate('prologue')}>
              <span className="pager-lbl"><ArrowLeft size={13} /> 返回序章</span>
              <strong>5 分钟全景与路线</strong>
            </button>
          )}
          {nextCh ? (
            <button type="button" className="pager-btn is-next" onClick={() => onSelectChapter(nextCh.id)}>
              <span className="pager-lbl">下一章 <ArrowRight size={13} /></span>
              <strong>{nextCh.num} · {nextCh.title}</strong>
            </button>
          ) : (
            <button type="button" className="pager-btn is-next" onClick={() => onNavigate('atlas')}>
              <span className="pager-lbl">前往全库速查 <ArrowRight size={13} /></span>
              <strong>40 技能五维速查图谱</strong>
            </button>
          )}
        </nav>
      </article>

      <SourceDrawer
        chapter={chapter}
        forcedPath={forcedSourcePath}
        onClearForcedPath={onClearForcedPath}
      />
    </div>
  );
}
