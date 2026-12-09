<script setup lang="ts">
import {
	DBBadge,
	DBCard,
	DBHeadingH2,
	DBHeadingH3,
	DBParagraph,
	DBStack,
} from '@db-ux/v-core-components';

type Train = {
	connection: string;
	load: string;
	departure: string;
	status: { label: string; semantic: 'successful' | 'informational' | 'warning' | 'critical' };
};

const trains: Train[] = [
	{
		connection: 'ICE 101 Hamburg–Berlin',
		load: '82%',
		departure: '08:42',
		status: { label: 'On time', semantic: 'successful' },
	},
	{
		connection: 'ICE 704 Munich–Frankfurt',
		load: '96%',
		departure: '09:15',
		status: { label: 'High load', semantic: 'warning' },
	},
	{
		connection: 'IC 2013 Cologne–Stuttgart',
		load: '71%',
		departure: '09:40',
		status: { label: 'Delayed', semantic: 'critical' },
	},
	{
		connection: 'RE 7 Kiel–Hamburg',
		load: '45%',
		departure: '10:05',
		status: { label: 'On time', semantic: 'successful' },
	},
];
</script>

<template>
	<DBStack gap="small">
		<DBHeadingH2 id="page-dashboard-trains-heading" visual-size="h4">Trains in focus</DBHeadingH2>
		<DBParagraph size="sm">Selected connections with their current operational status</DBParagraph>
		<!-- A list instead of the Table component: Table is still a concept and templates use
		     only components that are available in code. Each train is a Card of its own. -->
		<ul class="page-dashboard-trains" aria-labelledby="page-dashboard-trains-heading">
			<li v-for="train in trains" :key="train.connection">
				<DBCard spacing="small" class="page-dashboard-train">
					<DBHeadingH3 visual-size="p-medium">{{ train.connection }}</DBHeadingH3>
					<DBParagraph size="sm">Load {{ train.load }}</DBParagraph>
					<DBParagraph size="sm">Departure {{ train.departure }}</DBParagraph>
					<DBBadge :semantic="train.status.semantic">{{ train.status.label }}</DBBadge>
				</DBCard>
			</li>
		</ul>
	</DBStack>
</template>
