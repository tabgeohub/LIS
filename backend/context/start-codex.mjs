// Start a standalone Codex session in the backend, even from the website root.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('../', import.meta.url));
const env = { ...process.env };
const windows = process.platform === 'win32';
if (windows) {
  // A child CLI has no desktop provisioning service. Let it initialize its
  // own Windows sandbox. Leave the parent, permissions and user config alone.
  delete env.CODEX_WINDOWS_REGISTERED_CORE;
}

const args = process.argv.slice(2);
if (args.length === 1 && args[0] === '--check') {
  args.splice(0, 1, 'sandbox', '--', process.execPath, '-e', `
    const fs = require('node:fs');
    for (const file of ['AGENTS.md', 'context/README.md', 'context/shared/README.md',
                        'context/shared/workflows/flight-lifecycle.md']) {
      const [heading] = fs.readFileSync(file, 'utf8').split('\\n');
      console.log(file, heading.trim());
    }
  `);
}

const opts = { cwd, env, stdio: 'inherit' };
let result = spawnSync(windows ? 'codex.exe' : 'codex', args, opts);
if (windows && result.error?.code === 'ENOENT' && env.LOCALAPPDATA) {
  // A regular Windows terminal may not have the desktop app's CLI on PATH.
  const cli = join(env.LOCALAPPDATA, 'LIS-Context', 'cli-0.180.0',
    'node_modules', '@openai', 'codex', 'bin', 'codex.js');
  if (existsSync(cli)) result = spawnSync(process.execPath, [cli, ...args], opts);
}
if (result.error) console.error('Could not start Codex:', result.error.message);
process.exitCode = result.status ?? 1;
