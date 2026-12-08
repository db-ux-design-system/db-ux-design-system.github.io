import { Component, ViewEncapsulation } from '@angular/core';
import {
	DBFooter,
	DBFooterContent,
	DBFooterMeta,
	DBHeadingH2,
	DBLink,
} from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-footer-default',
	standalone: true,
	imports: [DBFooter, DBFooterContent, DBFooterMeta, DBHeadingH2, DBLink],
	styleUrl: './footer-default.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-footer>
			<db-footer-content>
				<div class="footer-default-groups">
					@for (group of linkGroups; track group.id) {
						<!-- Each group is its own navigation, named by its heading -->
						<nav class="footer-default-group" [attr.aria-labelledby]="group.id">
							<db-heading-h-2 [id]="group.id" visualSize="h6">{{ group.heading }}</db-heading-h-2>
							<ul class="footer-default-list">
								@for (link of group.links; track link.href) {
									<li>
										<db-link [href]="link.href" [showIcon]="false" [wrap]="true">{{
											link.label
										}}</db-link>
									</li>
								}
							</ul>
						</nav>
					}
				</div>
			</db-footer-content>
			<db-footer-meta copyright="Deutsche Bahn AG">
				<nav aria-label="Legal">
					<ul>
						@for (link of legalLinks; track link.href) {
							<li>
								<db-link [href]="link.href" variant="inline" size="small">{{ link.label }}</db-link>
							</li>
						}
					</ul>
				</nav>
			</db-footer-meta>
		</db-footer>
	`,
})
export class FooterDefaultComponent {
	readonly linkGroups = [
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

	readonly legalLinks = [
		{ label: 'Imprint', href: '/imprint' },
		{ label: 'Privacy', href: '/privacy' },
		{ label: 'Terms of use', href: '/terms' },
	];
}
