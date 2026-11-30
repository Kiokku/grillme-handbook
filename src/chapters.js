import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';

export const PARTS = [
  { id: 'align', label: '第一篇 · 先想清楚再动手' },
  { id: 'deliver', label: '第二篇 · 跨越聪明区交付' },
  { id: 'quality', label: '第三篇 · 质量、排障与常青' },
  { id: 'meta', label: '第四篇 · 驯化你的 Agent 环境' },
];

export const CHAPTERS = [...CHAPTERS_PART_1, ...CHAPTERS_PART_2];

export function getChapterById(id) {
  return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
}
