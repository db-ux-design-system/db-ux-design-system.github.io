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
} from '@db-ux/react-core-components';
import KpiCards from './kpi-cards';
import TrainsList from './trains-list';
import './page-dashboard.css';

const views = [
	{ href: '/monitoring', label: 'Overview' },
	{ href: '/monitoring/connections', label: 'Connections' },
	{ href: '/monitoring/utilization', label: 'Utilization' },
];

const currentView = '/monitoring';

type PageDashboardProps = {
	onShare?: () => void;
	onExportReport?: () => void;
};

export default function PageDashboard({ onShare, onExportReport }: PageDashboardProps) {
	const brand = <DBControlPanelBrand>Operations</DBControlPanelBrand>;
	const viewItems = views.map(({ href, label }) => (
		<DBControlPanelNavigationItem key={href}>
			<a href={href} aria-current={href === currentView ? 'page' : undefined}>
				{label}
			</a>
		</DBControlPanelNavigationItem>
	));

	return (
		// The Sub Navigation is hidden on mobile. There, the views sit in the mobile
		// Control Panel as a second level of the main navigation instead.
		<DBShell subNavigationDesktopPosition="left" subNavigationMobilePosition="none">
			<DBControlPanelDesktop brand={brand}>
				<DBControlPanelNavigation aria-label="Main navigation">
					{/* Active marks the area of the current page */}
					<DBControlPanelNavigationItem active>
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
			<DBControlPanelMobile burgerMenuLabel="Menu" brand={brand}>
				<DBControlPanelNavigation aria-label="Main navigation" variant="drilldown">
					<DBControlPanelNavigationItemGroup
						text="Monitoring"
						backButtonText="Back"
						active
						expanded
					>
						{viewItems}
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
					{viewItems}
				</DBControlPanelNavigation>
			</DBShellSubNavigation>
			<DBShellContent>
				<DBSection spacing="none" width="full">
					<DBStack gap="large" className="page-dashboard-content">
						<DBStack direction="row" justifyContent="space-between" alignment="center" wrap>
							<DBHeadingH1 visualSize="h2">Operations overview</DBHeadingH1>
							<DBStack direction="row" gap="small" width="auto" wrap>
								<DBButton type="button" variant="filled" icon="share" onClick={onShare}>
									Share report
								</DBButton>
								<DBButton type="button" variant="brand" icon="download" onClick={onExportReport}>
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
	);
}
