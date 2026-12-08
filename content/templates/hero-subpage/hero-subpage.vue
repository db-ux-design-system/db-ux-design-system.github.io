<script setup lang="ts">
import { DBButton, DBHeadingH1, DBParagraph, DBSection, DBStack } from '@db-ux/v-core-components';
const emit = defineEmits<{ primaryAction: []; secondaryAction: [] }>();
</script>
<template>
	<DBSection spacing="large" width="medium">
		<DBStack gap="large" alignment="start">
			<DBHeadingH1>Business travel</DBHeadingH1>
			<DBParagraph size="lg">
				Book, manage and bill trips for your whole team in one account.
			</DBParagraph>
			<DBStack direction="row" gap="small" :wrap="true">
				<DBButton type="button" variant="brand" @click="emit('primaryAction')">
					Create account
				</DBButton>
				<DBButton type="button" variant="filled" @click="emit('secondaryAction')">
					Compare plans
				</DBButton>
			</DBStack>
		</DBStack>
	</DBSection>
</template>
