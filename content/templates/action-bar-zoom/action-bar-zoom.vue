<script setup lang="ts">
import { ref } from 'vue';
import { DBButton, DBCard, DBStack, DBTooltip } from '@db-ux/v-core-components';
import './action-bar-zoom.css';

const MIN_ZOOM = 50;
const MAX_ZOOM = 200;
const STEP = 25;
const DEFAULT_ZOOM = 100;

const props = withDefaults(
	defineProps<{
		/** Zoom level in percent on the first render. */
		defaultZoom?: number;
	}>(),
	{ defaultZoom: 100 },
);
const emit = defineEmits<{ zoomChange: [zoom: number] }>();

const zoom = ref(props.defaultZoom);

function apply(next: number) {
	if (next === zoom.value) return;
	zoom.value = next;
	emit('zoomChange', next);
}

function change(delta: number) {
	apply(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom.value + delta)));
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
		role="toolbar"
		aria-label="Zoom"
		elevation-level="1"
		spacing="none"
		@keydown="handleKeyDown"
	>
		<DBStack direction="row" gap="none" alignment="center" class="action-bar-zoom-buttons">
			<!-- aria-disabled keeps the button focusable at the limit, disabled would drop the focus -->
			<DBButton
				type="button"
				variant="ghost"
				icon="minus"
				:no-text="true"
				:aria-disabled="zoom <= MIN_ZOOM"
				@click="change(-STEP)"
			>
				Zoom out
				<DBTooltip variant="label">Zoom out</DBTooltip>
			</DBButton>
			<!-- Shows the current value and resets it to 100 % -->
			<DBButton
				type="button"
				variant="ghost"
				class="action-bar-zoom-value"
				@click="apply(DEFAULT_ZOOM)"
			>
				{{ zoom }}%<DBTooltip>Reset to {{ DEFAULT_ZOOM }}%</DBTooltip>
			</DBButton>
			<!-- Announces the new value to screen readers after each change -->
			<span role="status" data-visually-hidden="true">Zoom {{ zoom }}%</span>
			<DBButton
				type="button"
				variant="ghost"
				icon="plus"
				:no-text="true"
				:aria-disabled="zoom >= MAX_ZOOM"
				@click="change(STEP)"
			>
				Zoom in
				<DBTooltip variant="label">Zoom in</DBTooltip>
			</DBButton>
		</DBStack>
	</DBCard>
</template>
