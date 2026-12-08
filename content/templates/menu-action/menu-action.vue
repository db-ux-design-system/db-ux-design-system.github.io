<script setup lang="ts">
import { ref } from 'vue';
import { DBButton, DBPopover } from '@db-ux/v-core-components';
import './menu-action.css';

const props = withDefaults(
	defineProps<{
		/** Opens the menu on the first render. */
		defaultOpen?: boolean;
	}>(),
	{ defaultOpen: false },
);
const emit = defineEmits<{ formatSelect: [format: string] }>();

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
	<!-- :open switches the Popover from hover/focus to click -->
	<DBPopover :open="open" placement="bottom-end" spacing="small" @keydown="handleKeyDown">
		<template #trigger>
			<DBButton type="button" variant="brand" icon-trailing="chevron_down" @click="open = !open">
				Save
			</DBButton>
		</template>
		<ul class="menu-action-list">
			<li v-for="format in formats" :key="format">
				<DBButton type="button" variant="ghost" width="full" @click="choose(format)">
					As {{ format }}
				</DBButton>
			</li>
		</ul>
	</DBPopover>
</template>
