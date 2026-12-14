#!/usr/bin/env node
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const exec = promisify(execFile);
const brief = text => String(text).trim().split(/\r?\n/).slice(0, 12).join('\n').slice(0, 2000);

export async function finish(root = process.cwd()) {
  for (const script of ['docs:index', 'docs:check']) {
    const options = { cwd: root, encoding: 'utf8', windowsHide: true, timeout: 30000, maxBuffer: 256 * 1024 };
    try {
      // npm sets this when called as docs:finish. Launch its CLI directly to
      // avoid an extra shell and support Windows paths containing spaces.
      if (process.env.npm_execpath) {
        await exec(process.execPath, [process.env.npm_execpath, 'run', '--silent', script], options);
      } else if (process.platform === 'win32') {
        await exec(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', `npm.cmd run --silent ${script}`], options);
      } else await exec('npm', ['run', '--silent', script], options);
    } catch (error) {
      return { ok: false, error: `${script} failed:\n${brief(error.stderr || error.stdout || error.message)}` };
    }
  }
  return { ok: true };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const result = await finish(process.argv[2]);
  if (result.ok) console.log('Documentation OK.');
  else { console.error(result.error); process.exitCode = 1; }
}
