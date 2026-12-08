<script setup lang="ts">
import { DBButton, DBCard, DBHeadingH2, DBSection, DBStack } from '@db-ux/v-core-components';
import './cta.css';
const emit = defineEmits<{ primaryAction: []; secondaryAction: [] }>();
</script>
<template>
	<DBSection spacing="large" width="medium">
		<DBCard spacing="large">
			<DBStack class="cta-content" gap="large" alignment="center">
				<DBHeadingH2>Ready to travel?</DBHeadingH2>
				<DBStack direction="row" gap="small" :wrap="true" justify-content="center">
					<DBButton type="button" variant="brand" @click="emit('primaryAction')">
						Book ticket
					</DBButton>
					<DBButton type="button" variant="filled" @click="emit('secondaryAction')">
						Get the app
					</DBButton>
				</DBStack>
			</DBStack>
		</DBCard>
	</DBSection>
</template>
