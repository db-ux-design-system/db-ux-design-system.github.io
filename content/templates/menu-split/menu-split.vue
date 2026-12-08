<script setup lang="ts">
import { ref } from 'vue';
import { DBButton, DBPopover, DBStack, DBTooltip } from '@db-ux/v-core-components';
import './menu-split.css';

const props = withDefaults(
	defineProps<{
		/** Opens the menu on the first render. */
		defaultOpen?: boolean;
	}>(),
	{ defaultOpen: false },
);
const emit = defineEmits<{ save: []; formatSelect: [format: string] }>();

const formats = ['JPG', 'PNG'];
const open = ref(props.defaultOpen);

function choose(format: string) {
	open.value = false;
	emit('formatSelect', format);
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
	<DBStack direction="row" gap="3x-small" width="auto">
		<DBButton type="button" variant="brand" @click="emit('save')">Save</DBButton>
		<!-- :open switches the Popover from hover/focus to click -->
		<DBPopover :open="open" placement="bottom-end" spacing="small" @keydown="handleKeyDown">
			<template #trigger>
				<DBButton
					type="button"
					variant="brand"
					icon="chevron_down"
					:no-text="true"
					@click="open = !open"
				>
					More save options
					<DBTooltip variant="label" placement="top">More save options</DBTooltip>
				</DBButton>
			</template>
			<ul class="menu-split-list">
				<li v-for="format in formats" :key="format">
					<DBButton type="button" variant="ghost" width="full" @click="choose(format)">
						Save as {{ format }}
					</DBButton>
				</li>
			</ul>
		</DBPopover>
	</DBStack>
</template>
