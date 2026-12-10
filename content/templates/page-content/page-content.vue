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
	DBHeadingH1,
	DBHeadingH2,
	DBParagraph,
	DBSection,
	DBShell,
	DBShellContent,
	DBStack,
	DBTooltip,
} from '@db-ux/v-core-components';
import PageContentFooter from './page-content-footer.vue';
import FeatureCards from './feature-cards.vue';
import './page-content.css';
</script>

<template>
	<DBShell>
		<DBControlPanelDesktop>
			<template #brand>
				<DBControlPanelBrand>Product Name</DBControlPanelBrand>
			</template>
			<DBControlPanelNavigation aria-label="Main navigation">
				<DBControlPanelNavigationItem>
					<a href="/" aria-current="page">Overview</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem>
					<a href="/services">Services</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem>
					<a href="/pricing">Pricing</a>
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
			<DBControlPanelNavigation aria-label="Main navigation">
				<DBControlPanelNavigationItem>
					<a href="/" aria-current="page">Overview</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem>
					<a href="/services">Services</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem>
					<a href="/pricing">Pricing</a>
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
		<DBShellContent>
			<DBSection spacing="medium" width="medium">
				<DBStack class="page-content-text" gap="medium">
					<DBHeadingH1>Plan business travel in one place</DBHeadingH1>
					<DBParagraph>
						Book trains, manage travel requests and keep an eye on costs. Everything your team needs
						for business travel is in one tool.
					</DBParagraph>
				</DBStack>
			</DBSection>
			<DBSection spacing="medium" width="medium">
				<DBStack gap="large">
					<DBStack class="page-content-text" gap="medium">
						<DBHeadingH2>What you can do</DBHeadingH2>
						<DBParagraph>Three features cover most of the daily work.</DBParagraph>
					</DBStack>
					<FeatureCards />
				</DBStack>
			</DBSection>
			<template #end-slot>
				<PageContentFooter />
			</template>
		</DBShellContent>
	</DBShell>
</template>
