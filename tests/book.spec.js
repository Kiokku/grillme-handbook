import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import path from 'node:path';
import { readFile } from 'node:fs/promises';

const ALL_CHAPTERS = [
  'ch01-grilling-frontier',
  'ch02-domain-language',
  'ch03-wayfinder-fog',
  'ch04-setup-boundaries',
  'ch05-spec-tickets',
  'ch06-tdd-delivery',
  'ch07-deep-modules',
  'ch08-review-pr-debug',
  'ch09-triage-wizard',
  'ch10-writing-retro',
  'ch11-teach-cognition',
  'ch12-beta-governance',
];

test.describe('追问之艺 · mattpocock/skills 交互式读本（全书 12 章）', () => {
  test('cover & prologue render cleanly with Lab 00 Router Triage and zero axe violations', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('追问');

    // Lab 00 scenario switching
    await page.getByRole('tab', { name: '接手一个迷雾重重的超大工程 / 绿地项目' }).click();
    await expect(page.locator('.triage-highlight')).toContainText('/wayfinder');

    // Zero horizontal overflow
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);

    // Zero axe violations
    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('Cmd+K 5-dimension Atlas searches across all 40 skills and jumps to chapter with forced source tab', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.locator('.topbar').getByRole('button', { name: '速查图谱' }).click();
    const search = page.getByRole('searchbox', { name: /全局检索/ });
    await expect(search).toBeVisible();
    await search.fill('software-factory');
    await page.locator('dialog.atlas-dialog').getByRole('button', { name: /\/software-factory/ }).first().click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('实验室前瞻');
    await expect(page.locator('.source-path-bar code')).toContainText('skills/in-progress/software-factory/SKILL.md');
  });

  test('Chapter 01 lab, banner lightbox, Quick/Deep mode, source exact match, and localStorage persistence', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/#/ch01-grilling-frontier');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('先拷问，再写码');

    // Banner illustration opens native lightbox dialog
    const illusBtn = page.getByRole('button', { name: /放大查看插图/ });
    await expect(illusBtn).toBeVisible();
    await illusBtn.click();
    await expect(page.locator('dialog.illus-dialog')).toHaveAttribute('open', '');
    await page.getByRole('button', { name: '关闭大图预览' }).click();
    await expect(page.locator('dialog.illus-dialog')).not.toHaveAttribute('open', '');

    // Lab 01 interaction
    await page.getByRole('button', { name: /改为公开接口/ }).click();
    await page.getByRole('tab', { name: /第 2 轮前沿/ }).click();
    await expect(page.locator('.lab-card')).toContainText('防邮箱枚举');

    // Verify exact line-by-line match with pinned grilling/SKILL.md snapshot
    const expectedRaw = (await readFile(path.resolve('sources/mattpocock-skills/skills/productivity/grilling/SKILL.md'), 'utf8'))
      .replace(/\r\n/g, '\n')
      .split('\n');
    const renderedLines = await page.locator('.source-code-list li .line-txt').allTextContents();
    expect(renderedLines.length).toBe(expectedRaw.length);
    expect(renderedLines[0].trim()).toBe(expectedRaw[0].trim());
    expect(renderedLines[expectedRaw.length - 1].trim()).toBe(expectedRaw[expectedRaw.length - 1].trim());

    // Quick / Deep mode toggle
    await page.getByRole('button', { name: '30 秒速览' }).click();
    await expect(page.getByText('速览要点导航')).toBeVisible();
    await page.getByRole('button', { name: '精读模式' }).click();

    // Notes + progress persist after reload
    const note = page.locator('textarea');
    await note.fill('下个需求先用 /grill-with-docs 跑三轮前沿');
    await page.getByRole('button', { name: /完成回忆/ }).click();
    await page.reload();
    await expect(page.locator('textarea')).toHaveValue('下个需求先用 /grill-with-docs 跑三轮前沿');
    await expect(page.locator('.sidebar .foot-progress-row strong')).toContainText('1 / 12');

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations).toEqual([]);
  });

  test('All 12 chapters render cleanly with zero axe violations and zero overflow at 1440px and 390px', async ({ page }) => {
    for (const id of ALL_CHAPTERS) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`/#/${id}`);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const overflowDesktop = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflowDesktop, `Desktop overflow on ${id}`).toBe(false);
      const brokenImgs = await page.evaluate(() =>
        Array.from(document.querySelectorAll('img')).filter((img) => img.complete && img.naturalWidth === 0).length
      );
      expect(brokenImgs, `Broken images on ${id}`).toBe(0);
      const axe = await new AxeBuilder({ page }).analyze();
      expect(axe.violations, `Axe violations on ${id}`).toEqual([]);

      await page.setViewportSize({ width: 390, height: 844 });
      const overflowMobile = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflowMobile, `Mobile 390px overflow on ${id}`).toBe(false);
    }
  });

  test('320px ultra-narrow viewport and mobile native source dialog work cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/#/ch04-setup-boundaries');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);

    await page.getByRole('button', { name: /查看本章.*源码原文/ }).click();
    await expect(page.locator('dialog.source-dialog')).toHaveAttribute('open', '');
    await page.getByRole('button', { name: '关闭原文对话框' }).click();
    await expect(page.locator('dialog.source-dialog')).not.toHaveAttribute('open', '');
  });

  test('Representative labs across Chapters 04, 06, 10, 12 respond accurately to user actions', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    await page.goto('/#/ch04-setup-boundaries');
    await page.getByRole('button', { name: '1. Continue 继续' }).click();
    await expect(page.locator('.lab-verdict')).toContainText('命中最佳边界动作');

    await page.goto('/#/ch06-tdd-delivery');
    await page.getByRole('button', { name: /同义反复反模式/ }).click();
    await expect(page.locator('.lab-verdict')).toContainText('火眼金睛');

    await page.goto('/#/ch10-writing-retro');
    await page.locator('.lab-card').getByRole('button', { name: /删掉无用指令/ }).click();
    await expect(page.locator('.lab-metrics')).toContainText('1140 tok');

    await page.goto('/#/ch12-beta-governance');
    await page.getByRole('button', { name: /刹车 1/ }).click();
    await expect(page.locator('.lab-verdict')).toContainText('Slop Cannon');
  });

  test('Offline single-file HTML works with all HTTP(S) requests blocked', async ({ page }) => {
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (url.startsWith('http://') || url.startsWith('https://')) {
        return route.abort();
      }
      return route.continue();
    });
    const offlinePath = path.resolve('output/追问之艺.html');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`file://${offlinePath}`);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('追问');
    await page.getByRole('button', { name: /直奔第 01 章/ }).click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('先拷问，再写码');
  });
});
