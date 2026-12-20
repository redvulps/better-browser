import { build } from 'esbuild';
import { chmod, cp, mkdir } from 'node:fs/promises';

await mkdir('dist/extension', { recursive: true });
await cp('extension', 'dist/extension', { recursive: true });
await build({
  entryPoints: ['src/extension/worker.ts', 'src/extension/popup.ts', 'src/extension/recorder.ts'],
  outdir: 'dist/extension', platform: 'browser', target: 'chrome116', bundle: true, format: 'esm'
});
await build({
  entryPoints: { mcp: 'src/agent/mcp.ts', bridge: 'src/bridge/server.ts', pair: 'src/agent/pair.ts' },
  outdir: 'dist', platform: 'node', target: 'node22', packages: 'external', bundle: true, format: 'esm',
  banner: { js: '#!/usr/bin/env node' }
});
for (const file of ['dist/mcp.js', 'dist/bridge.js', 'dist/pair.js']) {
  await chmod(file, 0o755);
}
