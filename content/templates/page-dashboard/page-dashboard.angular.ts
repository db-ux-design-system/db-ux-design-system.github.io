import { Component, output, ViewEncapsulation } from '@angular/core';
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
} from '@db-ux/ngx-core-components';
import { KpiCardsComponent } from './kpi-cards.component';
import { TrainsListComponent } from './trains-list.component';
@Component({
	selector: 'app-page-dashboard',
	standalone: true,
	imports: [
		KpiCardsComponent,
		TrainsListComponent,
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
	],
	styleUrl: './page-dashboard.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<!-- The Sub Navigation is hidden on mobile. There, the views sit in the mobile
		     Control Panel as a second level of the main navigation instead. -->
		<db-shell subNavigationDesktopPosition="left" subNavigationMobilePosition="none">
			<db-control-panel-desktop>
				<db-control-panel-brand brand>Operations</db-control-panel-brand>
				<db-control-panel-navigation aria-label="Main navigation">
					<!-- Active marks the area of the current page -->
					<db-control-panel-navigation-item [active]="true">
						<a href="/monitoring">Monitoring</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item>
						<a href="/planning">Planning</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item>
						<a href="/reports">Reports</a>
					</db-control-panel-navigation-item>
				</db-control-panel-navigation>
			</db-control-panel-desktop>
			<db-control-panel-mobile burgerMenuLabel="Menu">
				<db-control-panel-brand brand>Operations</db-control-panel-brand>
				<db-control-panel-navigation aria-label="Main navigation" variant="drilldown">
					<db-control-panel-navigation-item-group
						text="Monitoring"
						backButtonText="Back"
						[active]="true"
						[expanded]="true"
					>
						@for (view of views; track view.href) {
							<db-control-panel-navigation-item>
								<a
									[href]="view.href"
									[attr.aria-current]="view.href === currentView ? 'page' : null"
									>{{ view.label }}</a
								>
							</db-control-panel-navigation-item>
						}
					</db-control-panel-navigation-item-group>
					<db-control-panel-navigation-item>
						<a href="/planning">Planning</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item>
						<a href="/reports">Reports</a>
					</db-control-panel-navigation-item>
				</db-control-panel-navigation>
			</db-control-panel-mobile>
			<db-shell-sub-navigation aria-label="Monitoring">
				<db-control-panel-navigation aria-label="Monitoring" variant="tree">
					@for (view of views; track view.href) {
						<db-control-panel-navigation-item>
							<a
								[href]="view.href"
								[attr.aria-current]="view.href === currentView ? 'page' : null"
								>{{ view.label }}</a
							>
						</db-control-panel-navigation-item>
					}
				</db-control-panel-navigation>
			</db-shell-sub-navigation>
			<db-shell-content>
				<db-section spacing="none" width="full">
					<db-stack gap="large" className="page-dashboard-content">
						<db-stack
							direction="row"
							justifyContent="space-between"
							alignment="center"
							[wrap]="true"
						>
							<db-heading-h-1 visualSize="h2">Operations overview</db-heading-h-1>
							<db-stack direction="row" gap="small" width="auto" [wrap]="true">
								<db-button type="button" variant="filled" icon="share" (click)="share.emit()">
									Share report
								</db-button>
								<db-button
									type="button"
									variant="brand"
									icon="download"
									(click)="exportReport.emit()"
								>
									Export report
								</db-button>
							</db-stack>
						</db-stack>
						<app-kpi-cards />
						<app-trains-list />
					</db-stack>
				</db-section>
			</db-shell-content>
		</db-shell>
	`,
})
export class PageDashboardComponent {
	readonly share = output<void>();
	readonly exportReport = output<void>();
	readonly views = [
		{ href: '/monitoring', label: 'Overview' },
		{ href: '/monitoring/connections', label: 'Connections' },
		{ href: '/monitoring/utilization', label: 'Utilization' },
	];
	readonly currentView = '/monitoring';
}
