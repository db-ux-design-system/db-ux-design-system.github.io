<script setup lang="ts">
import { DBButton, DBCard, DBDivider, DBStack, DBTooltip } from '@db-ux/v-core-components';
import './action-bar-edit.css';

const emit = defineEmits<{ edit: []; duplicate: []; delete: [] }>();

// Arrow keys, Home and End move the focus between the buttons of the toolbar
function handleKeyDown(event: KeyboardEvent) {
	const buttons = Array.from(
		(event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>(
			'button:not(:disabled)',
		),
	);
	const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
	const targets: Record<string, number> = {
		ArrowRight: (index + 1) % buttons.length,
		ArrowLeft: (index - 1 + buttons.length) % buttons.length,
		Home: 0,
		End: buttons.length - 1,
	};
	if (index < 0 || !(event.key in targets)) return;
	event.preventDefault();
	buttons[targets[event.key]]?.focus();
}
</script>

<template>
	<DBCard
		role="toolbar"
		aria-label="File actions"
		elevation-level="1"
		spacing="none"
		@keydown="handleKeyDown"
	>
		<DBStack direction="row" gap="none" alignment="center" class="action-bar-edit-buttons">
			<DBButton type="button" variant="ghost" icon="pen" :no-text="true" @click="emit('edit')">
				Edit
				<DBTooltip variant="label">Edit</DBTooltip>
			</DBButton>
			<DBButton
				type="button"
				variant="ghost"
				icon="copy"
				:no-text="true"
				@click="emit('duplicate')"
			>
				Duplicate
				<DBTooltip variant="label">Duplicate</DBTooltip>
			</DBButton>
			<DBDivider variant="vertical" margin="none" />
			<!-- data-color marks the destructive action -->
			<DBButton
				type="button"
				variant="filled"
				icon="bin"
				:no-text="true"
				data-color="critical"
				@click="emit('delete')"
			>
				Delete
				<DBTooltip variant="label">Delete</DBTooltip>
			</DBButton>
		</DBStack>
	</DBCard>
</template>
