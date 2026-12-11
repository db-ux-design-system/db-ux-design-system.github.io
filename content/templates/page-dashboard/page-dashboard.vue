<script setup lang="ts">
import {
	DBButton,
	DBControlPanelBrand,
	DBControlPanelDesktop,
	DBControlPanelMobile,
	DBControlPanelNavigation,
	DBControlPanelNavigationItem,
	DBControlPanelNavigationItemGroup,
	DBHeadingH1,
	DBSection,
	DBShell,
	DBShellContent,
	DBShellSubNavigation,
	DBStack,
} from '@db-ux/v-core-components';
import KpiCards from './kpi-cards.vue';
import TrainsList from './trains-list.vue';
import './page-dashboard.css';

const views = [
	{ href: '/monitoring', label: 'Overview' },
	{ href: '/monitoring/connections', label: 'Connections' },
	{ href: '/monitoring/utilization', label: 'Utilization' },
];
const currentView = '/monitoring';

const emit = defineEmits<{ share: []; exportReport: [] }>();
</script>
<template>
	<!-- The Sub Navigation is hidden on mobile. There, the views sit in the mobile
	     Control Panel as a second level of the main navigation instead. -->
	<DBShell sub-navigation-desktop-position="left" sub-navigation-mobile-position="none">
		<DBControlPanelDesktop>
			<template #brand>
				<DBControlPanelBrand>Operations</DBControlPanelBrand>
			</template>
			<DBControlPanelNavigation aria-label="Main navigation">
				<!-- Active marks the area of the current page -->
				<DBControlPanelNavigationItem :active="true">
					<a href="/monitoring">Monitoring</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem>
					<a href="/planning">Planning</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem>
					<a href="/reports">Reports</a>
				</DBControlPanelNavigationItem>
			</DBControlPanelNavigation>
		</DBControlPanelDesktop>
		<DBControlPanelMobile burger-menu-label="Menu">
			<template #brand>
				<DBControlPanelBrand>Operations</DBControlPanelBrand>
			</template>
			<DBControlPanelNavigation aria-label="Main navigation" variant="drilldown">
				<DBControlPanelNavigationItemGroup
					text="Monitoring"
					back-button-text="Back"
					:active="true"
					:expanded="true"
				>
					<DBControlPanelNavigationItem v-for="view in views" :key="view.href">
						<a :href="view.href" :aria-current="view.href === currentView ? 'page' : undefined">
							{{ view.label }}
						</a>
					</DBControlPanelNavigationItem>
				</DBControlPanelNavigationItemGroup>
				<DBControlPanelNavigationItem>
					<a href="/planning">Planning</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem>
					<a href="/reports">Reports</a>
				</DBControlPanelNavigationItem>
			</DBControlPanelNavigation>
		</DBControlPanelMobile>
		<DBShellSubNavigation aria-label="Monitoring">
			<DBControlPanelNavigation aria-label="Monitoring" variant="tree">
				<DBControlPanelNavigationItem v-for="view in views" :key="view.href">
					<a :href="view.href" :aria-current="view.href === currentView ? 'page' : undefined">
						{{ view.label }}
					</a>
				</DBControlPanelNavigationItem>
			</DBControlPanelNavigation>
		</DBShellSubNavigation>
		<DBShellContent>
			<DBSection spacing="none" width="full">
				<DBStack gap="large" class="page-dashboard-content">
					<DBStack direction="row" justify-content="space-between" alignment="center" :wrap="true">
						<DBHeadingH1 visual-size="h2">Operations overview</DBHeadingH1>
						<DBStack direction="row" gap="small" width="auto" :wrap="true">
							<DBButton type="button" variant="filled" icon="share" @click="emit('share')">
								Share report
							</DBButton>
							<DBButton type="button" variant="brand" icon="download" @click="emit('exportReport')">
								Export report
							</DBButton>
						</DBStack>
					</DBStack>
					<KpiCards />
					<TrainsList />
				</DBStack>
			</DBSection>
		</DBShellContent>
	</DBShell>
</template>
