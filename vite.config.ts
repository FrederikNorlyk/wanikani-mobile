// vp migrate: merged .oxlintrc.json (123ca271e57b426bb32a14099ac8c18f).
import { sentrySvelteKit } from '@sentry/sveltekit/vite';
import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv, lazyPlugins } from 'vite-plus';

export default defineConfig(({ mode }) => {
	const { SENTRY_ORG, SENTRY_PROJECT } = loadEnv(
		mode,
		process.cwd(),
		'SENTRY_'
	);

	return {
		staged: {
			'*': 'vp check --fix'
		},
		fmt: {
			useTabs: true,
			singleQuote: true,
			trailingComma: 'none',
			printWidth: 80,
			sortPackageJson: true,
			sortTailwindcss: {
				stylesheet: './src/routes/layout.css'
			},
			svelte: {},
			associations: [
				{
					files: ['*.svelte'],
					language: 'svelte'
				}
			],
			ignorePatterns: [
				'package-lock.json',
				'pnpm-lock.yaml',
				'yarn.lock',
				'/static/',
				'.idea',
				'.agents/skills/**'
			]
		},
		lint: {
			ignorePatterns: ['.agents/skills/**'],
			plugins: ['typescript', 'unicorn', 'oxc'],
			categories: {
				correctness: 'error',
				perf: 'error',
				suspicious: 'error'
			},
			env: {
				builtin: true
			},
			options: {
				denyWarnings: true,
				typeAware: true,
				typeCheck: true
			},
			rules: {
				'unicorn/prefer-add-event-listener': 'off',
				'typescript/no-extraneous-class': 'off',
				'no-underscore-dangle': 'off',
				'vite-plus/prefer-vite-plus-imports': 'error',
				'vite-plus/vitest-matcher-types': 'error'
			},
			jsPlugins: [
				{
					name: 'vite-plus',
					specifier: 'vite-plus/oxlint-plugin'
				}
			]
		},
		plugins: lazyPlugins(() => [
			sentrySvelteKit({
				org: SENTRY_ORG,
				project: SENTRY_PROJECT
			}),
			tailwindcss(),
			sveltekit({
				adapter: adapter(),
				compilerOptions: { experimental: { async: true } },
				csp: {
					directives: {
						'frame-ancestors': ['self'],
						'script-src': ['self'],
						'worker-src': ['self', 'blob:']
					}
				},
				experimental: { remoteFunctions: true }
			})
		])
	};
});
