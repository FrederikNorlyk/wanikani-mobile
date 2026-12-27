<script lang="ts" module>
	import { cn } from '#lib/shadcn/utils.ts';
	import {
		buttonVariants,
		type ButtonProps,
		type ButtonSize,
		type ButtonVariant
	} from './button.ts';

	export {
		buttonVariants,
		type ButtonProps,
		type ButtonSize,
		type ButtonVariant
	};
</script>

<script lang="ts">
	let {
		class: className,
		variant = 'default',
		size = 'default',
		ref = $bindable(null),
		href = undefined,
		type = 'button',
		disabled,
		children,
		...restProps
	}: ButtonProps = $props();
</script>

{#if href}
	<a
		bind:this={ref}
		class={cn(buttonVariants({ variant, size }), className)}
		aria-disabled={disabled}
		data-slot="button"
		href={disabled ? undefined : href}
		role={disabled ? 'link' : undefined}
		tabindex={disabled ? -1 : undefined}
		{...restProps}
	>
		{@render children?.()}
	</a>
{:else}
	<button
		bind:this={ref}
		class={cn(buttonVariants({ variant, size }), className)}
		data-slot="button"
		{disabled}
		{type}
		{...restProps}
	>
		{@render children?.()}
	</button>
{/if}
