<script setup lang="ts">
import { ref } from 'vue';
import {
	DBButton,
	DBDivider,
	DBIcon,
	DBParagraph,
	DBPopover,
	DBStack,
	DBTooltip,
} from '@db-ux/v-core-components';
import './menu-context.css';

type FileAction = 'rename' | 'duplicate' | 'move' | 'delete';

const props = withDefaults(
	defineProps<{
		fileName?: string;
		/** Opens the menu on the first render. */
		defaultOpen?: boolean;
	}>(),
	{ fileName: 'Annual report.pdf', defaultOpen: false },
);
const emit = defineEmits<{ action: [action: FileAction] }>();

const actions: { action: FileAction; label: string }[] = [
	{ action: 'rename', label: 'Rename' },
	{ action: 'duplicate', label: 'Duplicate' },
	{ action: 'move', label: 'Move' },
];
const open = ref(props.defaultOpen);

function run(action: FileAction) {
	open.value = false;
	emit('action', action);
}

// Escape closes the menu and moves the focus back to the trigger
function handleKeyDown(event: KeyboardEvent) {
	if (event.key === 'Escape' && open.value) {
		open.value = false;
		(event.currentTarget as HTMLElement).querySelector('button')?.focus();
	}
}
</script>

<template>
	<DBStack direction="row" gap="small" alignment="center">
		<DBIcon icon="document" />
		<DBParagraph>{{ fileName }}</DBParagraph>
		<!-- :open switches the Popover from hover/focus to click -->
		<DBPopover :open="open" placement="bottom-end" spacing="small" @keydown="handleKeyDown">
			<template #trigger>
				<DBButton
					type="button"
					variant="ghost"
					icon="more_vertical"
					:no-text="true"
					@click="open = !open"
				>
					Actions for {{ fileName }}
					<DBTooltip variant="label" placement="top">Actions for {{ fileName }}</DBTooltip>
				</DBButton>
			</template>
			<ul class="menu-context-list">
				<li v-for="item in actions" :key="item.action">
					<DBButton type="button" variant="ghost" width="full" @click="run(item.action)">
						{{ item.label }}
					</DBButton>
				</li>
				<li role="presentation">
					<DBDivider />
				</li>
				<li>
					<!-- data-color marks the destructive action -->
					<DBButton
						type="button"
						variant="filled"
						width="full"
						data-color="critical"
						@click="run('delete')"
					>
						Delete
					</DBButton>
				</li>
			</ul>
		</DBPopover>
	</DBStack>
</template>
