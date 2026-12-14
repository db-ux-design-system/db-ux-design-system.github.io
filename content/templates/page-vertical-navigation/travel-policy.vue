<script setup lang="ts">
import { DBHeadingH1, DBParagraph, DBSection, DBTextGroup } from '@db-ux/v-core-components';
</script>

<template>
	<DBSection spacing="medium" width="medium">
		<DBTextGroup class="page-vertical-navigation-text" :text-spacing="true">
			<DBHeadingH1>Travel policy</DBHeadingH1>
			<DBParagraph>
				The travel policy applies to all business trips. It describes which tickets you can book,
				who approves a trip and how you submit your expenses.
			</DBParagraph>
			<DBParagraph>
				Book second class for trips under four hours. For longer trips, first class is allowed if
				your manager approves it in advance.
			</DBParagraph>
			<DBParagraph>
				Submit your receipts within 30 days after the trip. Late receipts can only be reimbursed
				with an approval from the finance team.
			</DBParagraph>
		</DBTextGroup>
	</DBSection>
</template>
