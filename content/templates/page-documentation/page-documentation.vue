<script setup lang="ts">
import {
	DBButton,
	DBControlPanelActions1,
	DBControlPanelActions2,
	DBControlPanelBrand,
	DBControlPanelDesktop,
	DBControlPanelMobile,
	DBControlPanelNavigation,
	DBControlPanelNavigationItem,
	DBControlPanelNavigationItemGroup,
	DBShell,
	DBShellContent,
	DBShellSubNavigation,
	DBTooltip,
} from '@db-ux/v-core-components';
import GuideArticle from './guide-article.vue';
import './page-documentation.css';

const guides = [
	{ href: '/guides/getting-started', label: 'Getting started' },
	{ href: '/guides/search', label: 'Search connections' },
	{ href: '/guides/booking', label: 'Book a trip' },
	{ href: '/guides/changes', label: 'Change a booking' },
	{ href: '/guides/expenses', label: 'Submit expenses' },
	{ href: '/guides/policy', label: 'Travel policy' },
];
const currentGuide = '/guides/expenses';
</script>

<template>
	<!-- The Sub Navigation is hidden on mobile. There, the guides sit in the mobile
	     Control Panel as a second level of the main navigation instead. -->
	<DBShell sub-navigation-desktop-position="left" sub-navigation-mobile-position="none">
		<DBControlPanelDesktop>
			<template #brand>
				<DBControlPanelBrand>Product Name</DBControlPanelBrand>
			</template>
			<DBControlPanelNavigation aria-label="Main navigation">
				<DBControlPanelNavigationItem>
					<a href="/">Overview</a>
				</DBControlPanelNavigationItem>
				<!-- Active marks the section of the current page -->
				<DBControlPanelNavigationItem :active="true">
					<a href="/guides">Guides</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem>
					<a href="/support">Support</a>
				</DBControlPanelNavigationItem>
			</DBControlPanelNavigation>
			<template #actions-1>
				<DBControlPanelActions1>
					<DBButton type="button" variant="ghost" icon="magnifying_glass" :no-text="true">
						Search
						<DBTooltip variant="label">Search</DBTooltip>
					</DBButton>
					<DBButton type="button" variant="ghost" icon="person" :no-text="true">
						Account
						<DBTooltip variant="label">Account</DBTooltip>
					</DBButton>
				</DBControlPanelActions1>
			</template>
			<template #actions-2>
				<DBControlPanelActions2>
					<DBButton type="button" variant="brand">Get started</DBButton>
				</DBControlPanelActions2>
			</template>
		</DBControlPanelDesktop>
		<DBControlPanelMobile burger-menu-label="Menu">
			<template #brand>
				<DBControlPanelBrand>Product Name</DBControlPanelBrand>
			</template>
			<DBControlPanelNavigation aria-label="Main navigation" variant="drilldown">
				<DBControlPanelNavigationItem>
					<a href="/">Overview</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItemGroup
					text="Guides"
					back-button-text="Back"
					:active="true"
					:expanded="true"
				>
					<DBControlPanelNavigationItem v-for="guide in guides" :key="guide.href">
						<a :href="guide.href" :aria-current="guide.href === currentGuide ? 'page' : undefined">
							{{ guide.label }}
						</a>
					</DBControlPanelNavigationItem>
				</DBControlPanelNavigationItemGroup>
				<DBControlPanelNavigationItem>
					<a href="/support">Support</a>
				</DBControlPanelNavigationItem>
			</DBControlPanelNavigation>
			<template #actions-1>
				<DBControlPanelActions1>
					<DBButton type="button" variant="ghost" icon="magnifying_glass" :no-text="true">
						Search
						<DBTooltip variant="label">Search</DBTooltip>
					</DBButton>
					<DBButton type="button" variant="ghost" icon="person" :no-text="true">
						Account
						<DBTooltip variant="label">Account</DBTooltip>
					</DBButton>
				</DBControlPanelActions1>
			</template>
			<template #actions-2>
				<DBControlPanelActions2>
					<DBButton type="button" variant="brand">Get started</DBButton>
				</DBControlPanelActions2>
			</template>
		</DBControlPanelMobile>
		<DBShellSubNavigation aria-label="Guides">
			<DBControlPanelNavigation aria-label="Guides" variant="tree">
				<DBControlPanelNavigationItem v-for="guide in guides" :key="guide.href">
					<a :href="guide.href" :aria-current="guide.href === currentGuide ? 'page' : undefined">
						{{ guide.label }}
					</a>
				</DBControlPanelNavigationItem>
			</DBControlPanelNavigation>
		</DBShellSubNavigation>
		<DBShellContent>
			<GuideArticle />
		</DBShellContent>
	</DBShell>
</template>
