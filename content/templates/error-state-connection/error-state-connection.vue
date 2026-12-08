<script setup lang="ts">
import {
	DBButton,
	DBHeadingH2,
	DBIcon,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/v-core-components';
import './error-state-connection.css';

const emit = defineEmits<{ retry: [] }>();
</script>

<template>
	<!-- role="alert" announces the error when it replaces the content after a failed request -->
	<DBStack gap="large" alignment="center" role="alert">
		<DBIcon class="error-state-connection-icon" icon="wifi_disabled" weight="48" />
		<DBTextGroup class="error-state-connection-text" alignment="center">
			<DBHeadingH2 visual-size="h5">Connection lost</DBHeadingH2>
			<DBParagraph
				>We couldn’t connect to the server. Please check your internet connection and try
				again.</DBParagraph
			>
		</DBTextGroup>
		<DBButton type="button" variant="filled" @click="emit('retry')">Try again</DBButton>
	</DBStack>
</template>
