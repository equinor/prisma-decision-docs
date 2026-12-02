import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { guides } from './guides.mjs';
import { pages } from './pages.mjs';
import { reviewPages } from './review-scope.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const workflow = fileURLToPath(new URL('../src/content/docs/workflow/', import.meta.url));

test('all captured pages have current merged guides', () => {
	assert.deepEqual(new Set(guides.map(guide => guide.page)), new Set(pages.map(page => page.folder)));
	assert.equal(new Set(guides.map(guide => guide.file ?? `${guide.page}.md`)).size, guides.length);
	execFileSync(process.execPath, ['tools/merge-guides.mjs', '--check'], { cwd: root, stdio: 'pipe' });
});

test('merged guides and the process index have working local links', async () => {
	const files = ['workflow.md', ...guides.map(guide => guide.file ?? `${guide.page}.md`)];
	for (const file of files) {
		const fullPath = file === 'workflow.md'
			? path.join(workflow, file)
			: path.join(workflow, 'pages', file);
		const content = await readFile(fullPath, 'utf8');
		if (file !== 'workflow.md') {
			const guide = guides.find(guide => (guide.file ?? `${guide.page}.md`) === file);
			const order = guides.indexOf(guide) + 2;
			assert.ok(content.startsWith(`---\ntitle: ${JSON.stringify(guide.title)}\nsidebar:\n  order: ${order}\n---\n`), file);
			assert.doesNotMatch(content, /^# /m, file);
			assert.doesNotMatch(content, /^\[(?:Previous: |Next: |Workflow\])/m, file);
		}
		const links = new Set();
		const pageLinks = [];
		let images = 0;
		for (const match of content.matchAll(/(!?)\[[^\]]*\]\((?:<([^>]+)>|([^)\s]+))\)/g)) {
			const target = match[2] ?? match[3];
			links.add(target);
			if (target.startsWith('./pages/')) pageLinks.push(target);
			if (/^(?:https?:|#)/.test(target)) continue;
			await access(path.resolve(path.dirname(fullPath), target.split('#')[0]));
			if (match[1]) images++;
		}
		if (file === 'workflow.md') {
			assert.deepEqual(
				pageLinks.filter(link => guides.some(guide => link === `./pages/${guide.file ?? `${guide.page}.md`}`)),
				guides.map(guide => `./pages/${guide.file ?? `${guide.page}.md`}`),
				'Page guide order differs from the process index',
			);
			for (const guide of guides) {
				assert.ok(links.has(`./pages/${guide.file ?? `${guide.page}.md`}`), `Guide missing from process index: ${guide.page}`);
			}
			continue;
		}
		const guide = guides.find(guide => (guide.file ?? `${guide.page}.md`) === file);
		const inScope = reviewPages === null || reviewPages.includes(guide.page);
		assert.equal(images, inScope ? guide.sections.reduce((sum, section) => sum + section.figures.length, 0) : 0, file);
	}
});
