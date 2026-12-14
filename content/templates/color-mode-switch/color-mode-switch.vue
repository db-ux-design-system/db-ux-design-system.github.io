<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { DBButton, DBTooltip } from '@db-ux/v-core-components';

type ColorMode = 'light' | 'dark';

const emit = defineEmits<{ modeChange: [mode: ColorMode] }>();
const mode = ref<ColorMode>('light');
const isDark = computed(() => mode.value === 'dark');

// Mode set on the page, otherwise the mode of the operating system
onMounted(() => {
	const pageMode = document.documentElement.dataset.mode;
	if (pageMode === 'light' || pageMode === 'dark') {
		mode.value = pageMode;
	} else {
		mode.value = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
	}
});

const toggleMode = () => {
	const nextMode: ColorMode = isDark.value ? 'light' : 'dark';
	document.documentElement.dataset.mode = nextMode;
	mode.value = nextMode;
	emit('modeChange', nextMode);
};
</script>

<template>
	<!-- The name stays "Dark Mode", aria-pressed announces whether it is on -->
	<DBButton
		type="button"
		variant="ghost"
		:icon="isDark ? 'sun' : 'moon'"
		:no-text="true"
		:aria-pressed="String(isDark)"
		@click="toggleMode"
	>
		Dark Mode
		<DBTooltip variant="label">Dark Mode</DBTooltip>
	</DBButton>
</template>
