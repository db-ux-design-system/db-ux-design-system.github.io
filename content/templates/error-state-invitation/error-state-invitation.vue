<script setup lang="ts">
import {
	DBButton,
	DBHeadingH2,
	DBIcon,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/v-core-components';
import './error-state-invitation.css';

const emit = defineEmits<{ login: [] }>();
</script>

<template>
	<DBStack gap="large" alignment="center">
		<DBIcon class="error-state-invitation-icon" icon="exclamation_mark_circle" weight="48" />
		<DBTextGroup class="error-state-invitation-text" alignment="center">
			<DBHeadingH2 visual-size="h5">Invalid invitation</DBHeadingH2>
			<DBParagraph>This invitation has expired or is no longer valid.</DBParagraph>
		</DBTextGroup>
		<DBButton type="button" variant="filled" @click="emit('login')">Continue to login</DBButton>
	</DBStack>
</template>
