import { Component, ViewEncapsulation } from '@angular/core';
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
} from '@db-ux/ngx-core-components';
import { GuideArticleComponent } from './guide-article.component';

@Component({
	selector: 'app-page-documentation',
	standalone: true,
	imports: [
		GuideArticleComponent,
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
	],
	styleUrl: './page-documentation.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<!-- The Sub Navigation is hidden on mobile. There, the guides sit in the mobile
		     Control Panel as a second level of the main navigation instead. -->
		<db-shell subNavigationDesktopPosition="left" subNavigationMobilePosition="none">
			<db-control-panel-desktop>
				<db-control-panel-brand brand>Product Name</db-control-panel-brand>
				<db-control-panel-navigation aria-label="Main navigation">
					<db-control-panel-navigation-item>
						<a href="/">Overview</a>
					</db-control-panel-navigation-item>
					<!-- Active marks the section of the current page -->
					<db-control-panel-navigation-item [active]="true">
						<a href="/guides">Guides</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item>
						<a href="/support">Support</a>
					</db-control-panel-navigation-item>
				</db-control-panel-navigation>
				<db-control-panel-actions-1 actions-1>
					<db-button type="button" variant="ghost" icon="magnifying_glass" [noText]="true">
						Search
						<db-tooltip variant="label">Search</db-tooltip>
					</db-button>
					<db-button type="button" variant="ghost" icon="person" [noText]="true">
						Account
						<db-tooltip variant="label">Account</db-tooltip>
					</db-button>
				</db-control-panel-actions-1>
				<db-control-panel-actions-2 actions-2>
					<db-button type="button" variant="brand">Get started</db-button>
				</db-control-panel-actions-2>
			</db-control-panel-desktop>
			<db-control-panel-mobile burgerMenuLabel="Menu">
				<db-control-panel-brand brand>Product Name</db-control-panel-brand>
				<db-control-panel-navigation aria-label="Main navigation" variant="drilldown">
					<db-control-panel-navigation-item>
						<a href="/">Overview</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item-group
						text="Guides"
						backButtonText="Back"
						[active]="true"
						[expanded]="true"
					>
						@for (guide of guides; track guide.href) {
							<db-control-panel-navigation-item>
								<a
									[href]="guide.href"
									[attr.aria-current]="guide.href === currentGuide ? 'page' : null"
									>{{ guide.label }}</a
								>
							</db-control-panel-navigation-item>
						}
					</db-control-panel-navigation-item-group>
					<db-control-panel-navigation-item>
						<a href="/support">Support</a>
					</db-control-panel-navigation-item>
				</db-control-panel-navigation>
				<db-control-panel-actions-1 actions-1>
					<db-button type="button" variant="ghost" icon="magnifying_glass" [noText]="true">
						Search
						<db-tooltip variant="label">Search</db-tooltip>
					</db-button>
					<db-button type="button" variant="ghost" icon="person" [noText]="true">
						Account
						<db-tooltip variant="label">Account</db-tooltip>
					</db-button>
				</db-control-panel-actions-1>
				<db-control-panel-actions-2 actions-2>
					<db-button type="button" variant="brand">Get started</db-button>
				</db-control-panel-actions-2>
			</db-control-panel-mobile>
			<db-shell-sub-navigation aria-label="Guides">
				<db-control-panel-navigation aria-label="Guides" variant="tree">
					@for (guide of guides; track guide.href) {
						<db-control-panel-navigation-item>
							<a
								[href]="guide.href"
								[attr.aria-current]="guide.href === currentGuide ? 'page' : null"
								>{{ guide.label }}</a
							>
						</db-control-panel-navigation-item>
					}
				</db-control-panel-navigation>
			</db-shell-sub-navigation>
			<db-shell-content>
				<app-guide-article />
			</db-shell-content>
		</db-shell>
	`,
})
export class PageDocumentationComponent {
	readonly guides = [
		{ href: '/guides/getting-started', label: 'Getting started' },
		{ href: '/guides/search', label: 'Search connections' },
		{ href: '/guides/booking', label: 'Book a trip' },
		{ href: '/guides/changes', label: 'Change a booking' },
		{ href: '/guides/expenses', label: 'Submit expenses' },
		{ href: '/guides/policy', label: 'Travel policy' },
	];
	readonly currentGuide = '/guides/expenses';
}
