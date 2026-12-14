import { Component } from '@angular/core';
import { DBFooter, DBFooterContent, DBFooterMeta, DBLink } from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-page-content-footer',
	standalone: true,
	imports: [DBFooter, DBFooterContent, DBFooterMeta, DBLink],
	template: `
		<db-footer>
			<db-footer-content>
				<nav aria-label="Footer">
					<ul>
						<li><db-link href="/help">Help</db-link></li>
						<li><db-link href="/contact">Contact</db-link></li>
						<li><db-link href="/accessibility">Accessibility</db-link></li>
					</ul>
				</nav>
			</db-footer-content>
			<db-footer-meta copyright="Deutsche Bahn AG">
				<db-link href="/imprint">Imprint</db-link>
				<db-link href="/privacy">Privacy</db-link>
			</db-footer-meta>
		</db-footer>
	`,
})
export class PageContentFooterComponent {}
