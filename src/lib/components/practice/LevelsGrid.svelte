<script lang="ts">
	import Button from '#lib/components/button/Button.svelte';
	import { Progress } from '#lib/shadcn/components/ui/progress/index.ts';
	import SubjectsRepository from '#lib/repository/database/subjectsRepository.ts';
	import ProgressRepository from '#lib/repository/database/progressRepository.ts';
	import { calculatePercentage } from '#lib/util/mathUtil.ts';
	import { cn } from '#lib/shadcn/utils.ts';
	import UserRepository from '#lib/repository/local-storage/userRepository.ts';
	import { onMount } from 'svelte';

	interface Props {
		onSelectLevel: (level: number) => void;
	}

	const { onSelectLevel }: Props = $props();

	let maxLevelGranted = $state(0);
	let subjectCounts = $state<Record<number, number>>([]);
	let progressCounts = $state<Record<number, number>>([]);

	onMount(() => {
		UserRepository.getUser().then(
			(user) => (maxLevelGranted = user.maxLevelGranted)
		);

		Promise.all([
			SubjectsRepository.countAllLevels(),
			ProgressRepository.countAllLevels()
		]).then(([s, p]) => {
			subjectCounts = s;
			progressCounts = p;
		});
	});
</script>

{#each Array.from({ length: 60 }, (_, i) => i + 1) as level (level)}
	{const completed = $derived(progressCounts[level] ?? 0)}
	{const total = $derived(subjectCounts[level] ?? 1)}

	<Button
		class="h-auto w-auto rounded-md"
		buttonColor="white"
		disabled={maxLevelGranted < level}
		onclick={() => onSelectLevel(level)}
		size="medium"
	>
		<Progress
			class={cn('absolute bottom-0 rounded-t-none', {
				"**:data-[slot='progress-indicator']:bg-amber-300": completed === total
			})}
			value={calculatePercentage(completed, total)}
		/>
		{level}
	</Button>
{/each}
