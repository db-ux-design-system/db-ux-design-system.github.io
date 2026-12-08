import { Component, output, ViewEncapsulation } from '@angular/core';
import {
	DBButton,
	DBHeadingH2,
	DBIcon,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-error-state-connection',
	standalone: true,
	imports: [DBButton, DBHeadingH2, DBIcon, DBParagraph, DBStack, DBTextGroup],
	styleUrl: './error-state-connection.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<!-- role="alert" announces the error when it replaces the content after a failed request -->
		<db-stack gap="large" alignment="center" role="alert">
			<db-icon class="error-state-connection-icon" icon="wifi_disabled" weight="48"></db-icon>
			<db-text-group class="error-state-connection-text" alignment="center">
				<db-heading-h-2 visualSize="h5">Connection lost</db-heading-h-2>
				<db-paragraph
					>We couldn’t connect to the server. Please check your internet connection and try
					again.</db-paragraph
				>
			</db-text-group>
			<db-button type="button" variant="filled" (click)="retry.emit()">Try again</db-button>
		</db-stack>
	`,
})
export class ErrorStateConnectionComponent {
	readonly retry = output<void>();
}
