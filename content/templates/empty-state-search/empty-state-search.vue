<script setup lang="ts">
import {
	DBButton,
	DBHeadingH2,
	DBIcon,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/v-core-components';
import './empty-state-search.css';

withDefaults(defineProps<{ searchTerm?: string }>(), { searchTerm: 'XYZ' });
const emit = defineEmits<{ clear: [] }>();
</script>

<template>
	<DBStack gap="large" alignment="center">
		<DBIcon class="empty-state-search-icon" icon="magnifying_glass" weight="48" />
		<!-- role="status" announces the result when it replaces the list after a search -->
		<DBTextGroup class="empty-state-search-text" alignment="center" role="status">
			<DBHeadingH2 visual-size="h5">No entry found</DBHeadingH2>
			<DBParagraph>
				Your search “{{ searchTerm }}” did not match any entry. Please try again.
			</DBParagraph>
		</DBTextGroup>
		<DBButton type="button" variant="filled" icon="cross" @click="emit('clear')"
			>Clear search</DBButton
		>
	</DBStack>
</template>
