// Bundled raw source snapshots of github.com/mattpocock/skills pinned at v1.3.2 (commit adadb05)
export const REVISION = 'adadb05629fd2a12717e1db6b4aa698116b6c3c9';
export const VERSION = 'v1.3.2';
export const REPO_ROOT = `https://github.com/mattpocock/skills/blob/${REVISION}`;

const rawModules = import.meta.glob(
  [
    '../sources/mattpocock-skills/README.md',
    '../sources/mattpocock-skills/CLAUDE.md',
    '../sources/mattpocock-skills/GLOSSARY.md',
    '../sources/mattpocock-skills/SCOPE.md',
    '../sources/mattpocock-skills/skills/**/*.md',
    '../sources/mattpocock-skills/skills/**/*.sh',
    '../sources/mattpocock-skills/skills/**/*.cjs',
    '../sources/mattpocock-skills/.out-of-scope/*.md',
    '../sources/mattpocock-skills/.agents/adr/*.md',
  ],
  { query: '?raw', import: 'default', eager: true }
);

const PREFIX = '../sources/mattpocock-skills/';

export const SOURCE_MAP = Object.fromEntries(
  Object.entries(rawModules).map(([fullPath, raw]) => {
    const rel = fullPath.startsWith(PREFIX) ? fullPath.slice(PREFIX.length) : fullPath;
    const text = typeof raw === 'string' ? raw : '';
    const lines = text.replace(/\r\n/g, '\n').split('\n');
    return [
      rel,
      {
        path: rel,
        raw: text,
        lines,
        url: `${REPO_ROOT}/${rel}`,
      },
    ];
  })
);

export function getSourceFile(relPath) {
  return SOURCE_MAP[relPath] || null;
}

export function listAllSourcePaths() {
  return Object.keys(SOURCE_MAP).sort();
}
