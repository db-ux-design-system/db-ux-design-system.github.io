<script setup lang="ts">
import { DBBadge, DBCard, DBHeadingH2, DBParagraph, DBStack } from '@db-ux/v-core-components';

type Kpi = {
	title: string;
	value: string;
	description: string;
	status: { label: string; semantic: 'successful' | 'informational' | 'warning' | 'critical' };
};

const kpis: Kpi[] = [
	{
		title: 'Punctuality',
		value: '93%',
		description: 'Arrivals within the time window',
		status: { label: 'On target', semantic: 'successful' },
	},
	{
		title: 'Connections',
		value: '1,248',
		description: 'Active trips today',
		status: { label: 'Normal', semantic: 'informational' },
	},
	{
		title: 'Disruptions',
		value: '7',
		description: 'Open operational notices',
		status: { label: 'Watch', semantic: 'warning' },
	},
];
</script>

<template>
	<div class="page-dashboard-kpis">
		<DBCard v-for="kpi in kpis" :key="kpi.title" spacing="small">
			<DBStack gap="small">
				<DBStack direction="row" justify-content="space-between" alignment="center">
					<DBHeadingH2 visual-size="p-small">{{ kpi.title }}</DBHeadingH2>
					<DBBadge :semantic="kpi.status.semantic">{{ kpi.status.label }}</DBBadge>
				</DBStack>
				<p class="page-dashboard-kpi-value">{{ kpi.value }}</p>
				<DBParagraph size="sm">{{ kpi.description }}</DBParagraph>
			</DBStack>
		</DBCard>
	</div>
</template>
