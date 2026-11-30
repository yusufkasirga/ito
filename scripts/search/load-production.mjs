import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
import * as aliases from '../../lib/blog-aliases.mjs';
import * as content from '../../lib/blog-content.mjs';
import * as library from '../../lib/library-content.mjs';

// The same production TypeScript loading pattern used by the existing search
// tests. No ranking logic or article fixtures are copied into the acceptance run.
export function productionSearch() {
  const root = process.cwd();
  const cache = new Map();
  function load(relative) {
    const filename = path.resolve(root, relative);
    if (cache.has(filename)) return cache.get(filename);
    const exports = {};
    cache.set(filename, exports);
    const require = (specifier) => {
      if (specifier.endsWith('/blog-aliases.mjs')) return aliases;
      if (specifier.endsWith('/blog-content.mjs')) return content;
      if (specifier.endsWith('/library-content.mjs')) return library;
      const target = specifier.startsWith('@/') ? path.join(root, specifier.slice(2)) : path.resolve(path.dirname(filename), specifier);
      const resolved = [target, `${target}.ts`, `${target}.tsx`].find(existsSync);
      if (!resolved) throw new Error(`Unexpected production search dependency: ${specifier}`);
      return load(resolved);
    };
    const code = ts.transpileModule(readFileSync(filename, 'utf8'), {
      fileName: filename,
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText;
    new vm.Script(code, { filename }).runInNewContext({ exports, require, URL, URLSearchParams, process: { env: {} } }, { timeout: 1500 });
    return exports;
  }
  const { blogEntries } = load('app/blog/blogCatalog.ts');
  const { getGuideSearchCatalog } = load('lib/guide-search-catalog.ts');
  return {
    catalog: getGuideSearchCatalog(blogEntries),
    ...load('lib/guide-search.ts'),
    getGuideListing: load('lib/guide-topics.ts').getGuideListing,
    sourceCatalog: { aliases, content, library },
  };
}
