<script setup lang="ts">
import {
	DBControlPanelBrand,
	DBControlPanelDesktop,
	DBControlPanelMobile,
	DBControlPanelNavigation,
	DBControlPanelNavigationItem,
	DBControlPanelNavigationItemGroup,
	DBShell,
	DBShellContent,
} from '@db-ux/v-core-components';
import TravelPolicy from './travel-policy.vue';
import './page-vertical-navigation.css';
</script>

<template>
	<DBShell control-panel-desktop-position="left">
		<DBControlPanelDesktop>
			<template #brand>
				<DBControlPanelBrand>Product Name</DBControlPanelBrand>
			</template>
			<DBControlPanelNavigation aria-label="Main navigation" variant="drilldown">
				<DBControlPanelNavigationItem icon="house">
					<a href="/">Overview</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItemGroup icon="train" text="Trips" back-button-text="Back">
					<DBControlPanelNavigationItem>
						<a href="/trips/upcoming">Upcoming trips</a>
					</DBControlPanelNavigationItem>
					<DBControlPanelNavigationItem>
						<a href="/trips/past">Past trips</a>
					</DBControlPanelNavigationItem>
					<DBControlPanelNavigationItem>
						<a href="/trips/requests">Requests</a>
					</DBControlPanelNavigationItem>
				</DBControlPanelNavigationItemGroup>
				<DBControlPanelNavigationItem icon="document">
					<a href="/policy" aria-current="page">Travel policy</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem icon="line_chart">
					<a href="/reports">Reports</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem icon="persons">
					<a href="/team">Team</a>
				</DBControlPanelNavigationItem>
			</DBControlPanelNavigation>
		</DBControlPanelDesktop>
		<DBControlPanelMobile burger-menu-label="Menu">
			<template #brand>
				<DBControlPanelBrand>Product Name</DBControlPanelBrand>
			</template>
			<DBControlPanelNavigation aria-label="Main navigation" variant="drilldown">
				<DBControlPanelNavigationItem icon="house">
					<a href="/">Overview</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItemGroup icon="train" text="Trips" back-button-text="Back">
					<DBControlPanelNavigationItem>
						<a href="/trips/upcoming">Upcoming trips</a>
					</DBControlPanelNavigationItem>
					<DBControlPanelNavigationItem>
						<a href="/trips/past">Past trips</a>
					</DBControlPanelNavigationItem>
					<DBControlPanelNavigationItem>
						<a href="/trips/requests">Requests</a>
					</DBControlPanelNavigationItem>
				</DBControlPanelNavigationItemGroup>
				<DBControlPanelNavigationItem icon="document">
					<a href="/policy" aria-current="page">Travel policy</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem icon="line_chart">
					<a href="/reports">Reports</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem icon="persons">
					<a href="/team">Team</a>
				</DBControlPanelNavigationItem>
			</DBControlPanelNavigation>
		</DBControlPanelMobile>
		<DBShellContent>
			<TravelPolicy />
		</DBShellContent>
	</DBShell>
</template>
