<script lang="ts" module>
	import {
		toggleVariants,
		type ToggleSize,
		type ToggleVariant,
		type ToggleVariants
	} from './toggle-variants.ts';

	export {
		toggleVariants,
		type ToggleSize,
		type ToggleVariant,
		type ToggleVariants
	};
</script>

<script lang="ts">
	import { Toggle as TogglePrimitive } from 'bits-ui';
	import { cn } from '#lib/shadcn/utils.ts';

	let {
		ref = $bindable(null),
		pressed = $bindable(false),
		class: className,
		size = 'default',
		variant = 'default',
		...restProps
	}: TogglePrimitive.RootProps & {
		variant?: ToggleVariant;
		size?: ToggleSize;
	} = $props();
</script>

<TogglePrimitive.Root
	class={cn(toggleVariants({ variant, size }), className)}
	data-slot="toggle"
	bind:ref
	bind:pressed
	{...restProps}
/>
