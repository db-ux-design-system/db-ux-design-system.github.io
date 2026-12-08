import { Component, ViewEncapsulation } from '@angular/core';
import {
	DBFooter,
	DBFooterContent,
	DBFooterMeta,
	DBHeadingH2,
	DBLink,
	DBParagraph,
} from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-footer-social',
	standalone: true,
	imports: [DBFooter, DBFooterContent, DBFooterMeta, DBHeadingH2, DBLink, DBParagraph],
	styleUrl: './footer-social.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-footer>
			<db-footer-content>
				<div class="footer-social-content">
					<!-- Brand with a short claim, like the start of the page -->
					<div class="footer-social-brand">
						<db-paragraph size="lg">
							<strong>Deutsche Bahn</strong>
						</db-paragraph>
						<db-paragraph size="sm">Travel by train across Germany and Europe.</db-paragraph>
					</div>
					<div class="footer-social-groups">
						@for (group of linkGroups; track group.id) {
							<!-- Each group is its own navigation, named by its heading -->
							<nav class="footer-social-group" [attr.aria-labelledby]="group.id">
								<db-heading-h-2 [id]="group.id" visualSize="h6">{{ group.heading }}</db-heading-h-2>
								<ul class="footer-social-list">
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
						<nav class="footer-social-group" aria-labelledby="footer-social-media">
							<db-heading-h-2 id="footer-social-media" visualSize="h6">Social Media</db-heading-h-2>
							<ul class="footer-social-list">
								@for (link of socialLinks; track link.href) {
									<li>
										<db-link
											[href]="link.href"
											content="external"
											target="_blank"
											referrerPolicy="no-referrer"
											[wrap]="true"
											>{{ link.label }}</db-link
										>
									</li>
								}
							</ul>
						</nav>
						<nav class="footer-social-group" aria-labelledby="footer-social-language">
							<db-heading-h-2 id="footer-social-language" visualSize="h6">Language</db-heading-h-2>
							<ul class="footer-social-list">
								@for (language of languages; track language.lang) {
									<li>
										<db-link
											[href]="language.href"
											[attr.lang]="language.lang"
											[attr.hreflang]="language.lang"
											[attr.aria-current]="language.current ? 'true' : null"
											[showIcon]="false"
											>{{ language.label }}</db-link
										>
									</li>
								}
							</ul>
						</nav>
					</div>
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
export class FooterSocialComponent {
	readonly linkGroups = [
		{
			id: 'footer-social-service',
			heading: 'Service',
			links: [
				{ label: 'Help and contact', href: '/help' },
				{ label: 'Accessibility', href: '/accessibility' },
				{ label: 'Feedback', href: '/feedback' },
			],
		},
		{
			id: 'footer-social-company',
			heading: 'Company',
			links: [
				{ label: 'About us', href: '/about' },
				{ label: 'Careers', href: '/careers' },
				{ label: 'Press', href: '/press' },
			],
		},
		{
			id: 'footer-social-resources',
			heading: 'Resources',
			links: [
				{ label: 'Documentation', href: '/documentation' },
				{ label: 'Downloads', href: '/downloads' },
				{ label: 'Release notes', href: '/release-notes' },
			],
		},
	];

	readonly socialLinks = [
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/deutsche-bahn-ag/' },
		{ label: 'Instagram', href: 'https://www.instagram.com/deutschebahn/' },
		{ label: 'Facebook', href: 'https://www.facebook.com/DeutscheBahn/' },
		{ label: 'Threads', href: 'https://www.threads.com/@deutschebahn' },
	];
	// The language switch is a link to the same page in the other language
	readonly languages = [
		{ label: 'English', lang: 'en', href: '/en', current: true },
		{ label: 'Deutsch', lang: 'de', href: '/de', current: false },
	];
	readonly legalLinks = [
		{ label: 'Imprint', href: '/imprint' },
		{ label: 'Privacy', href: '/privacy' },
		{ label: 'Terms of use', href: '/terms' },
	];
}
