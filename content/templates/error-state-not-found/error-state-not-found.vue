<script setup lang="ts">
import {
	DBHeadingH2,
	DBIcon,
	DBLink,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/v-core-components';
import './error-state-not-found.css';
</script>

<template>
	<DBStack gap="large" alignment="center">
		<DBIcon class="error-state-not-found-icon" icon="question_mark_circle" weight="48" />
		<DBTextGroup class="error-state-not-found-text" alignment="center">
			<DBHeadingH2 visual-size="h5">Page not found</DBHeadingH2>
			<DBParagraph>Sorry, we couldn’t find this page (error 404).</DBParagraph>
		</DBTextGroup>
		<!-- A link, because the action navigates to another page -->
		<DBLink href="/" content="internal">Go to home</DBLink>
	</DBStack>
</template>
