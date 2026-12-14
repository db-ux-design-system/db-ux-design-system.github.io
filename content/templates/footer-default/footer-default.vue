<script setup lang="ts">
import {
	DBFooter,
	DBFooterContent,
	DBFooterMeta,
	DBHeadingH2,
	DBLink,
} from '@db-ux/v-core-components';
import './footer-default.css';

const linkGroups = [
	{
		id: 'footer-default-service',
		heading: 'Service',
		links: [
			{ label: 'Help and contact', href: '/help' },
			{ label: 'Accessibility', href: '/accessibility' },
			{ label: 'Feedback', href: '/feedback' },
		],
	},
	{
		id: 'footer-default-company',
		heading: 'Company',
		links: [
			{ label: 'About us', href: '/about' },
			{ label: 'Careers', href: '/careers' },
			{ label: 'Press', href: '/press' },
		],
	},
	{
		id: 'footer-default-resources',
		heading: 'Resources',
		links: [
			{ label: 'Documentation', href: '/documentation' },
			{ label: 'Downloads', href: '/downloads' },
			{ label: 'Release notes', href: '/release-notes' },
		],
	},
];

const legalLinks = [
	{ label: 'Imprint', href: '/imprint' },
	{ label: 'Privacy', href: '/privacy' },
	{ label: 'Terms of use', href: '/terms' },
];
</script>

<template>
	<DBFooter>
		<DBFooterContent>
			<div class="footer-default-groups">
				<!-- Each group is its own navigation, named by its heading -->
				<nav
					v-for="group in linkGroups"
					:key="group.id"
					class="footer-default-group"
					:aria-labelledby="group.id"
				>
					<DBHeadingH2 :id="group.id" visual-size="h6">{{ group.heading }}</DBHeadingH2>
					<ul class="footer-default-list">
						<li v-for="link in group.links" :key="link.href">
							<DBLink :href="link.href" :show-icon="false" :wrap="true">{{ link.label }}</DBLink>
						</li>
					</ul>
				</nav>
			</div>
		</DBFooterContent>
		<DBFooterMeta copyright="Deutsche Bahn AG">
			<nav aria-label="Legal">
				<ul>
					<li v-for="link in legalLinks" :key="link.href">
						<DBLink :href="link.href" variant="inline" size="small">{{ link.label }}</DBLink>
					</li>
				</ul>
			</nav>
		</DBFooterMeta>
	</DBFooter>
</template>
