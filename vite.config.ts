import { sentrySvelteKit } from '@sentry/sveltekit/vite';
import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
	const { SENTRY_ORG, SENTRY_PROJECT } = loadEnv(
		mode,
		process.cwd(),
		'SENTRY_'
	);

	return {
		plugins: [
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
		]
	};
});
