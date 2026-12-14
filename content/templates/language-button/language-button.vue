<script setup lang="ts">
import { computed, ref } from 'vue';
import { DBButton, DBTooltip } from '@db-ux/v-core-components';

type Language = 'en' | 'de';

const LANGUAGES: Record<Language, string> = { en: 'English', de: 'Deutsch' };

const props = withDefaults(
	defineProps<{
		/** Language on the first render. */
		defaultLanguage?: Language;
	}>(),
	{ defaultLanguage: 'en' },
);
const emit = defineEmits<{ languageChange: [language: Language] }>();

const language = ref<Language>(props.defaultLanguage);
const next = computed<Language>(() => (language.value === 'en' ? 'de' : 'en'));

// Two languages: each click switches to the other one
function toggle() {
	language.value = next.value;
	emit('languageChange', language.value);
}
</script>

<template>
	<!-- The button shows the current language, the tooltip names the language it switches to -->
	<DBButton type="button" variant="ghost" icon="globe" @click="toggle">
		<span :lang="language">{{ LANGUAGES[language] }}</span>
		<DBTooltip>
			Switch to <span :lang="next">{{ LANGUAGES[next] }}</span>
		</DBTooltip>
	</DBButton>
</template>
