<script setup lang="ts">
import { ref } from 'vue';
import { DBButton, DBDivider, DBPopover } from '@db-ux/v-core-components';
import './menu-user.css';

const props = withDefaults(
	defineProps<{
		userName?: string;
		/** Opens the menu on the first render. */
		defaultOpen?: boolean;
	}>(),
	{ userName: 'Alex Miller', defaultOpen: false },
);
const emit = defineEmits<{ setStatus: []; settings: []; signOut: [] }>();

const open = ref(props.defaultOpen);

// Closes the menu before the action runs
function run(action: 'setStatus' | 'settings' | 'signOut') {
	open.value = false;
	if (action === 'setStatus') emit('setStatus');
	if (action === 'settings') emit('settings');
	if (action === 'signOut') emit('signOut');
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
			<DBButton type="button" variant="ghost" icon="person" @click="open = !open">
				{{ userName }}
			</DBButton>
		</template>
		<ul class="menu-user-list">
			<li>
				<DBButton
					type="button"
					variant="ghost"
					width="full"
					icon="face_smiling"
					@click="run('setStatus')"
				>
					Set status
				</DBButton>
			</li>
			<li>
				<DBButton
					type="button"
					variant="ghost"
					width="full"
					icon="gear_wheel"
					@click="run('settings')"
				>
					Settings
				</DBButton>
			</li>
			<li role="presentation">
				<DBDivider />
			</li>
			<li>
				<!-- data-color marks the action that ends the session -->
				<DBButton
					type="button"
					variant="filled"
					width="full"
					icon="log_out"
					data-color="critical"
					@click="run('signOut')"
				>
					Sign out
				</DBButton>
			</li>
		</ul>
	</DBPopover>
</template>
