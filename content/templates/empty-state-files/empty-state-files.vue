<script setup lang="ts">
import {
	DBButton,
	DBHeadingH2,
	DBIcon,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/v-core-components';
import './empty-state-files.css';

const emit = defineEmits<{ create: [] }>();
</script>

<template>
	<DBStack gap="large" alignment="center">
		<DBIcon class="empty-state-files-icon" icon="document" weight="48" />
		<DBTextGroup class="empty-state-files-text" alignment="center">
			<DBHeadingH2 visual-size="h5">No files found</DBHeadingH2>
			<DBParagraph>No files have been created yet.</DBParagraph>
		</DBTextGroup>
		<DBButton type="button" variant="filled" icon="plus" @click="emit('create')"
			>New document</DBButton
		>
	</DBStack>
</template>
