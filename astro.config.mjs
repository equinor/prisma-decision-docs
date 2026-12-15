// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import md3Theme from 'starlight-theme-md3';
import starlightSidebarTopics from 'starlight-sidebar-topics';
import { satteri } from '@astrojs/markdown-satteri';
import { markdownLinks } from './src/plugins/markdown-links.mjs';
import { mathKatex } from './src/plugins/math-katex.mjs';

const DOCS_REPO = 'https://github.com/equinor/prisma-decision-docs';
const PRISMA_REPO = 'https://github.com/equinor/prisma-decision';

// Allow overriding site/base for forks or previews:
//   SITE=https://example.com BASE=/ npm run build
const site = process.env.SITE ?? 'https://equinor.github.io';
const base = process.env.BASE ?? '/prisma-decision-docs';

// https://astro.build/config
export default defineConfig({
	site,
	base,
	trailingSlash: 'always',
	// Bind to all interfaces so port forwarding works in Codespaces / dev containers,
	// where the forwarder connects over IPv4 while `localhost` resolves to `::1`.
	server: { host: true },
	markdown: {
		processor: satteri({
			// `math` parses $...$ / $$...$$; `rawHtml` lets inline HTML tables render.
			features: { math: true, rawHtml: true },
			mdastPlugins: [markdownLinks({ base })],
			hastPlugins: [mathKatex()],
		}),
	},
	integrations: [
		starlight({
			title: 'prisma-decision',
			description: 'Domain documentation for the prisma-decision decision analysis application.',
			logo: { src: './src/assets/prisma-logo.png', alt: 'Prisma logo' },
			favicon: '/favicon.png',
			components: {
				Hero: './src/components/Hero.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
			},
			social: [{ icon: 'github', label: 'GitHub', href: PRISMA_REPO }],
			editLink: { baseUrl: `${DOCS_REPO}/edit/main/` },
			lastUpdated: true,
			customCss: ['katex/dist/katex.min.css', './src/styles/custom.css'],
			// Each top-level section is a "topic" with its own sidebar; only the
			// current section's navigation is shown.
			plugins: [
				md3Theme(),
				starlightSidebarTopics([
					{
						label: 'Methodology',
						link: '/methodology/',
						icon: 'open-book',
						items: [
							{ label: 'Overview', slug: 'methodology' },
							{
								label: 'Facilitation guide',
								items: [
									{ slug: 'methodology/facilitation_guide' },
									{ slug: 'methodology/facilitation_guide/why_framing' },
									{ slug: 'methodology/facilitation_guide/framing_session_preparation' },
									{ slug: 'methodology/facilitation_guide/running_framing_session' },
									{ slug: 'methodology/facilitation_guide/from_frame_to_process' },
									{ slug: 'methodology/facilitation_guide/facilitation_techniques_for_framing' },
									{ slug: 'methodology/facilitation_guide/one_pager' },
								],
							},
							{
								label: 'Technical notes',
								items: [
									{ slug: 'methodology/technical_notes/influence_diagram' },
									{ slug: 'methodology/technical_notes/influence_diagram_assumptions' },
								],
							},
						],
					},
					{
						label: 'Workflow',
						link: '/workflow/',
						icon: 'rocket',
						items: [{ autogenerate: { directory: 'workflow' } }],
					},
					{
						label: 'Troubleshooting',
						link: '/troubleshooting/',
						icon: 'warning',
						items: [{ autogenerate: { directory: 'troubleshooting' } }],
					},
				]),
			],
		}),
	],
});
