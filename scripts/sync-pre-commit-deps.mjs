// Pins the `additional_dependencies` of the prettier and eslint hooks in .pre-commit-config.yaml
// to the versions installed in node_modules, so the hooks format and lint like `pnpm lint`.
// Run after `pnpm install`/`pnpm update` (the weekly dependency update workflow does).
//
//   node scripts/sync-pre-commit-deps.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONFIG = path.join(ROOT, '.pre-commit-config.yaml');

const installedVersion = (name) =>
	JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules', name, 'package.json'), 'utf8'))
		.version;

const config = fs.readFileSync(CONFIG, 'utf8');
const changes = [];
// list items like `- prettier@3.9.10` or `- '@eslint/js@10.0.1'`
const synced = config.replace(
	/^(\s*- '?)((?:@[\w.-]+\/)?[\w.-]+)@([^'\s]+)('?)$/gm,
	(line, prefix, name, version, quote) => {
		const installed = installedVersion(name);
		if (installed === version) return line;
		changes.push(`${name} ${version} -> ${installed}`);
		return `${prefix}${name}@${installed}${quote}`;
	}
);

if (synced !== config) fs.writeFileSync(CONFIG, synced);
console.log(changes.length ? changes.join('\n') : 'pre-commit dependencies are in sync');
