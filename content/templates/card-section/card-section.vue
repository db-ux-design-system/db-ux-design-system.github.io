<script setup lang="ts">
import {
	DBCard,
	DBHeadingH2,
	DBHeadingH3,
	DBLink,
	DBParagraph,
	DBSection,
	DBStack,
} from '@db-ux/v-core-components';
import './card-section.css';

type CardSectionItem = {
	title: string;
	description: string;
	linkText: string;
	href: string;
};

const items: CardSectionItem[] = [
	{
		title: 'Regional transport',
		description: 'Local trains and buses with one ticket for your region.',
		linkText: 'Explore regional tickets',
		href: '#regional',
	},
	{
		title: 'Long-distance travel',
		description: 'Fast connections between major cities across Germany.',
		linkText: 'Explore long-distance fares',
		href: '#long-distance',
	},
	{
		title: 'Business customers',
		description: 'Travel management and central billing for companies.',
		linkText: 'Explore business offers',
		href: '#business',
	},
];
</script>

<template>
	<DBSection width="medium">
		<DBStack gap="large">
			<DBStack gap="medium">
				<DBHeadingH2>Explore our services</DBHeadingH2>
				<DBParagraph size="lg">Find the right offer for the way you travel.</DBParagraph>
			</DBStack>
			<ul class="card-section-list">
				<li v-for="item in items" :key="item.href">
					<DBCard spacing="medium">
						<DBStack gap="medium" alignment="start">
							<DBHeadingH3 visual-size="h4">{{ item.title }}</DBHeadingH3>
							<DBParagraph>{{ item.description }}</DBParagraph>
							<DBLink :href="item.href" content="internal">{{ item.linkText }}</DBLink>
						</DBStack>
					</DBCard>
				</li>
			</ul>
		</DBStack>
	</DBSection>
</template>
