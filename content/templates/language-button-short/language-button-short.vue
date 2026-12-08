<script setup lang="ts">
import { computed, ref } from 'vue';
import { DBButton, DBTooltip } from '@db-ux/v-core-components';

type Language = 'en' | 'de';

const LANGUAGES: Record<Language, { code: string; name: string }> = {
	en: { code: 'EN', name: 'English' },
	de: { code: 'DE', name: 'Deutsch' },
};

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
	<!-- The code alone is not self-explanatory: the tooltip names the current language and the
	     language the button switches to -->
	<DBButton type="button" variant="ghost" @click="toggle">
		{{ LANGUAGES[language].code }}
		<DBTooltip>
			<span :lang="language">{{ LANGUAGES[language].name }}</span
			>, switch to
			<span :lang="next">{{ LANGUAGES[next].name }}</span>
		</DBTooltip>
	</DBButton>
</template>
