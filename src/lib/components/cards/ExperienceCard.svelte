<script lang="ts">
	import type { Role } from '#lib/content/index.ts';
	import { useExperienceState } from '#lib/state/index.ts';
	import RoleRow from './RoleRow.svelte';

	const RECENT_ROLE_COUNT = 3;
	const ROW_STAGGER_MS = 80;

	let { roles }: { roles: Role[] } = $props();

	const experience = useExperienceState();
	const recentRoles = $derived(roles.slice(0, RECENT_ROLE_COUNT));
	const olderRoles = $derived(roles.slice(RECENT_ROLE_COUNT));
</script>

<div class="flex h-full flex-col card-surface">
	<div class="mb-4 flex items-baseline justify-between gap-4">
		<h2 class="text-2xl text-foreground">Experience</h2>
		<button
			class="text-accent link-underline"
			aria-expanded={experience.showOlder}
			onclick={() => experience.toggle()}
		>
			{experience.showOlder ? 'Show less' : 'Show all'}
		</button>
	</div>
	{#key experience.opened}
		<ol
			class="flex min-h-0 flex-1 flex-col overscroll-contain {experience.showOlder
				? 'overflow-y-auto'
				: 'overflow-hidden'}"
		>
			{#each recentRoles as role, index (role.company)}
				<RoleRow {role} {index} animationDelayMs={index * ROW_STAGGER_MS} />
			{/each}
			<li
				class="grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none {experience.showOlder
					? 'grid-rows-[1fr]'
					: 'grid-rows-[0fr]'}"
				inert={!experience.showOlder}
			>
				<ol class="min-h-0 overflow-hidden">
					{#each olderRoles as role, index (role.company)}
						<RoleRow
							{role}
							index={RECENT_ROLE_COUNT + index}
							animationDelayMs={index * ROW_STAGGER_MS}
						/>
					{/each}
				</ol>
			</li>
		</ol>
	{/key}
</div>
