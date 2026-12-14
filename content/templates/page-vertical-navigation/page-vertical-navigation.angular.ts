import { Component, ViewEncapsulation } from '@angular/core';
import {
	DBControlPanelBrand,
	DBControlPanelDesktop,
	DBControlPanelMobile,
	DBControlPanelNavigation,
	DBControlPanelNavigationItem,
	DBControlPanelNavigationItemGroup,
	DBShell,
	DBShellContent,
} from '@db-ux/ngx-core-components';
import { TravelPolicyComponent } from './travel-policy.component';

@Component({
	selector: 'app-page-vertical-navigation',
	standalone: true,
	imports: [
		TravelPolicyComponent,
		DBControlPanelBrand,
		DBControlPanelDesktop,
		DBControlPanelMobile,
		DBControlPanelNavigation,
		DBControlPanelNavigationItem,
		DBControlPanelNavigationItemGroup,
		DBShell,
		DBShellContent,
	],
	styleUrl: './page-vertical-navigation.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-shell controlPanelDesktopPosition="left">
			<db-control-panel-desktop>
				<db-control-panel-brand brand>Product Name</db-control-panel-brand>
				<db-control-panel-navigation aria-label="Main navigation" variant="drilldown">
					<db-control-panel-navigation-item icon="house">
						<a href="/">Overview</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item-group icon="train" text="Trips" backButtonText="Back">
						<db-control-panel-navigation-item>
							<a href="/trips/upcoming">Upcoming trips</a>
						</db-control-panel-navigation-item>
						<db-control-panel-navigation-item>
							<a href="/trips/past">Past trips</a>
						</db-control-panel-navigation-item>
						<db-control-panel-navigation-item>
							<a href="/trips/requests">Requests</a>
						</db-control-panel-navigation-item>
					</db-control-panel-navigation-item-group>
					<db-control-panel-navigation-item icon="document">
						<a href="/policy" aria-current="page">Travel policy</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item icon="line_chart">
						<a href="/reports">Reports</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item icon="persons">
						<a href="/team">Team</a>
					</db-control-panel-navigation-item>
				</db-control-panel-navigation>
			</db-control-panel-desktop>
			<db-control-panel-mobile burgerMenuLabel="Menu">
				<db-control-panel-brand brand>Product Name</db-control-panel-brand>
				<db-control-panel-navigation aria-label="Main navigation" variant="drilldown">
					<db-control-panel-navigation-item icon="house">
						<a href="/">Overview</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item-group icon="train" text="Trips" backButtonText="Back">
						<db-control-panel-navigation-item>
							<a href="/trips/upcoming">Upcoming trips</a>
						</db-control-panel-navigation-item>
						<db-control-panel-navigation-item>
							<a href="/trips/past">Past trips</a>
						</db-control-panel-navigation-item>
						<db-control-panel-navigation-item>
							<a href="/trips/requests">Requests</a>
						</db-control-panel-navigation-item>
					</db-control-panel-navigation-item-group>
					<db-control-panel-navigation-item icon="document">
						<a href="/policy" aria-current="page">Travel policy</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item icon="line_chart">
						<a href="/reports">Reports</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item icon="persons">
						<a href="/team">Team</a>
					</db-control-panel-navigation-item>
				</db-control-panel-navigation>
			</db-control-panel-mobile>
			<db-shell-content>
				<app-travel-policy />
			</db-shell-content>
		</db-shell>
	`,
})
export class PageVerticalNavigationComponent {}
