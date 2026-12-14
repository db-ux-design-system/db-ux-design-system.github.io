<script setup lang="ts">
import { DBCard, DBHeadingH3, DBParagraph, DBStack } from '@db-ux/v-core-components';

type Feature = {
	title: string;
	description: string;
};

const features: Feature[] = [
	{
		title: 'Book trips',
		description: 'Search connections and book tickets for yourself or colleagues.',
	},
	{
		title: 'Approve requests',
		description: 'Review travel requests and approve them with a single click.',
	},
	{
		title: 'Track costs',
		description: 'See all expenses per team and per month at a glance.',
	},
];
</script>

<template>
	<ul class="page-content-cards">
		<li v-for="feature in features" :key="feature.title">
			<DBCard spacing="small">
				<DBStack gap="small">
					<DBHeadingH3 visual-size="h5">{{ feature.title }}</DBHeadingH3>
					<DBParagraph>{{ feature.description }}</DBParagraph>
				</DBStack>
			</DBCard>
		</li>
	</ul>
</template>
