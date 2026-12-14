<script setup lang="ts">
import { DBButton, DBHeadingH1, DBParagraph, DBSection, DBStack } from '@db-ux/v-core-components';
import './hero.css';
const emit = defineEmits<{ primaryAction: []; secondaryAction: [] }>();
</script>
<template>
	<DBSection spacing="large" width="medium">
		<DBStack class="hero-content" gap="large" alignment="center">
			<DBHeadingH1>Travel across Germany</DBHeadingH1>
			<DBParagraph size="lg">
				Plan your journey, book tickets and get live updates in one app.
			</DBParagraph>
			<DBStack direction="row" gap="small" :wrap="true" justify-content="center">
				<DBButton type="button" variant="brand" @click="emit('primaryAction')">
					Plan journey
				</DBButton>
				<DBButton type="button" variant="filled" @click="emit('secondaryAction')">
					View offers
				</DBButton>
			</DBStack>
		</DBStack>
	</DBSection>
</template>
