import { Component, ViewEncapsulation } from '@angular/core';
import {
	DBHeadingH2,
	DBIcon,
	DBLink,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-error-state-not-found',
	standalone: true,
	imports: [DBHeadingH2, DBIcon, DBLink, DBParagraph, DBStack, DBTextGroup],
	styleUrl: './error-state-not-found.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-stack gap="large" alignment="center">
			<db-icon class="error-state-not-found-icon" icon="question_mark_circle" weight="48"></db-icon>
			<db-text-group class="error-state-not-found-text" alignment="center">
				<db-heading-h-2 visualSize="h5">Page not found</db-heading-h-2>
				<db-paragraph>Sorry, we couldn’t find this page (error 404).</db-paragraph>
			</db-text-group>
			<!-- A link, because the action navigates to another page -->
			<db-link href="/" content="internal">Go to home</db-link>
		</db-stack>
	`,
})
export class ErrorStateNotFoundComponent {}
