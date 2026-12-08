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
	DBHeadingH1,
	DBHeadingH2,
	DBParagraph,
	DBSection,
	DBShell,
	DBShellContent,
	DBStack,
	DBTooltip,
} from '@db-ux/ngx-core-components';
import { PageContentFooterComponent } from './page-content-footer.component';
import { FeatureCardsComponent } from './feature-cards.component';

@Component({
	selector: 'app-page-content',
	standalone: true,
	imports: [
		PageContentFooterComponent,
		FeatureCardsComponent,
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
	],
	styleUrl: './page-content.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-shell>
			<db-control-panel-desktop>
				<db-control-panel-brand brand>Product Name</db-control-panel-brand>
				<db-control-panel-navigation aria-label="Main navigation">
					<db-control-panel-navigation-item>
						<a href="/" aria-current="page">Overview</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item>
						<a href="/services">Services</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item>
						<a href="/pricing">Pricing</a>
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
				<db-control-panel-navigation aria-label="Main navigation">
					<db-control-panel-navigation-item>
						<a href="/" aria-current="page">Overview</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item>
						<a href="/services">Services</a>
					</db-control-panel-navigation-item>
					<db-control-panel-navigation-item>
						<a href="/pricing">Pricing</a>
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
			<db-shell-content>
				<db-section spacing="medium" width="medium">
					<db-stack class="page-content-text" gap="medium">
						<db-heading-h-1>Plan business travel in one place</db-heading-h-1>
						<db-paragraph>
							Book trains, manage travel requests and keep an eye on costs. Everything your team
							needs for business travel is in one tool.
						</db-paragraph>
					</db-stack>
				</db-section>
				<db-section spacing="medium" width="medium">
					<db-stack gap="large">
						<db-stack class="page-content-text" gap="medium">
							<db-heading-h-2>What you can do</db-heading-h-2>
							<db-paragraph>Three features cover most of the daily work.</db-paragraph>
						</db-stack>
						<app-feature-cards />
					</db-stack>
				</db-section>
				<app-page-content-footer end-slot />
			</db-shell-content>
		</db-shell>
	`,
})
export class PageContentComponent {}
