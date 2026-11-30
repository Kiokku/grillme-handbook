// Scan Chinese prose files for AI-slop candidates per humanizer-zh + mow-repo2ebook/DESLOP.md
import { readFile } from 'node:fs/promises';

const files = process.argv.slice(2);
if (!files.length) {
  console.error('Usage: node scripts/deslop-scan.mjs <files...>');
  process.exit(1);
}

const RULES = [
  { name: '黑话与空泛大词', re: /(赋能|抓手|范式|闭环|沉淀|锻造|焊死|铸进|关联资产|收录资产|练习足迹)/g },
  { name: '翻译腔短语', re: /(读完这一章，你将能够|适用现场|解释性回忆检验|带回你的真实项目|活体应用|耐久教训|语言卫生)/g },
  { name: '夸张修饰', re: /(极其利落|极其鲜明|颇具挑衅性|瞬间跃升|原形毕露|致命天敌|翻天覆地|彻底颠覆|完美闭环|重磅|神器)/g },
  { name: '不是X而是Y模板', re: /(不是[^，。！？]{2,24}，而是)/g },
  { name: '双破折号堆叠', re: /——[^。\n]{2,60}——/g },
  { name: '公式化归因开头', re: /['"`]\s*(原文|原\s*Skill|原作者|本书运行时)/g },
  { name: '编辑过程痕迹', re: /(更新后的原文|新版原文|上一稿|这一段是刚补充)/g },
];

let totalHits = 0;
let multiSemiCount = 0;
let dashCount = 0;

for (const file of files) {
  const txt = await readFile(file, 'utf8');
  const lines = txt.split('\n');
  console.log(`\n=== ${file} ===`);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const semis = (line.match(/；/g) || []).length;
    if (semis >= 3) {
      multiSemiCount++;
      console.log(`  [分号密集(${semis})] L${i + 1}: ${line.trim().slice(0, 110)}`);
    }
    const dashes = (line.match(/——/g) || []).length;
    dashCount += dashes;
    for (const rule of RULES) {
      rule.re.lastIndex = 0;
      const m = line.match(rule.re);
      if (m) {
        totalHits += m.length;
        console.log(`  [${rule.name}] L${i + 1}: ${m.join(', ')}  |  ${line.trim().slice(0, 100)}`);
      }
    }
  }
}

console.log(`\n--- Summary ---\nRule hits: ${totalHits} | >=3-semicolon lines: ${multiSemiCount} | Total em-dashes (——): ${dashCount}`);
