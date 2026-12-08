<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { DBButton, DBCard, DBStack, DBTooltip } from '@db-ux/v-core-components';
import './action-bar-player.css';

const emit = defineEmits<{ previous: []; playingChange: [playing: boolean]; next: [] }>();

const playing = ref(false);
// The label names the action the button performs next
const playLabel = computed(() => (playing.value ? 'Pause' : 'Play'));

function toggle() {
	playing.value = !playing.value;
	emit('playingChange', playing.value);
}

const toolbar = ref<{ $el: HTMLElement } | null>(null);

// Roving tabindex: only one button of the toolbar is a tab stop, so Tab enters the toolbar
// on the last focused button. A disabled button can not take the focus, the first enabled
// one becomes the tab stop instead
function setTabStop(element: HTMLElement, active?: EventTarget | null) {
	const buttons = Array.from(element.querySelectorAll<HTMLButtonElement>('button'));
	const enabled = buttons.filter((button) => !button.disabled);
	const stop = enabled.find((button) => button === active) ?? enabled[0];
	for (const button of buttons) button.tabIndex = button === stop ? 0 : -1;
}

onMounted(() => {
	if (toolbar.value) setTabStop(toolbar.value.$el);
});

// The focused button becomes the tab stop, whether reached by arrow key, Tab or click
function handleFocusIn(event: FocusEvent) {
	setTabStop(event.currentTarget as HTMLElement, event.target);
}

// Arrow keys, Home and End move the focus between the buttons of the toolbar
function handleKeyDown(event: KeyboardEvent) {
	const buttons = Array.from(
		(event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>('button'),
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
		ref="toolbar"
		role="toolbar"
		aria-label="Player"
		elevation-level="1"
		spacing="none"
		@keydown="handleKeyDown"
		@focusin="handleFocusIn"
	>
		<DBStack direction="row" gap="none" class="action-bar-player-buttons">
			<DBButton
				type="button"
				variant="ghost"
				icon="skip_backward"
				:no-text="true"
				@click="emit('previous')"
			>
				Previous
				<DBTooltip variant="label">Previous</DBTooltip>
			</DBButton>
			<DBButton
				type="button"
				variant="ghost"
				:icon="playing ? 'pause' : 'play'"
				:no-text="true"
				@click="toggle"
			>
				{{ playLabel }}
				<DBTooltip variant="label">{{ playLabel }}</DBTooltip>
			</DBButton>
			<DBButton
				type="button"
				variant="ghost"
				icon="skip_forward"
				:no-text="true"
				@click="emit('next')"
			>
				Next
				<DBTooltip variant="label">Next</DBTooltip>
			</DBButton>
		</DBStack>
	</DBCard>
</template>
