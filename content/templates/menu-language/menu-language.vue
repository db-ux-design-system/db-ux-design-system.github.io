<script setup lang="ts">
import { computed, ref } from 'vue';
import { DBButton, DBPopover } from '@db-ux/v-core-components';
import './menu-language.css';

const props = withDefaults(
	defineProps<{
		/** Language code of the current language. */
		defaultLanguage?: string;
		/** Opens the menu on the first render. */
		defaultOpen?: boolean;
	}>(),
	{ defaultLanguage: 'en', defaultOpen: false },
);
const emit = defineEmits<{ languageChange: [language: string] }>();

const languages = [
	{ code: 'de', label: 'Deutsch' },
	{ code: 'en', label: 'English' },
	{ code: 'es', label: 'Español' },
	{ code: 'fr', label: 'Français' },
	{ code: 'it', label: 'Italiano' },
];
const open = ref(props.defaultOpen);
const language = ref(props.defaultLanguage);
const current = computed(() => languages.find(({ code }) => code === language.value));

function choose(code: string) {
	open.value = false;
	language.value = code;
	emit('languageChange', code);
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
			<DBButton type="button" variant="ghost" icon="globe" @click="open = !open">
				{{ current?.label }}
			</DBButton>
		</template>
		<ul class="menu-language-list">
			<li v-for="item in languages" :key="item.code">
				<!-- lang lets screen readers pronounce the name in its own language -->
				<DBButton
					type="button"
					variant="ghost"
					width="full"
					:lang="item.code"
					:icon-trailing="item.code === language ? 'check' : undefined"
					:aria-current="item.code === language ? 'true' : undefined"
					@click="choose(item.code)"
				>
					{{ item.label }}
				</DBButton>
			</li>
		</ul>
	</DBPopover>
</template>
