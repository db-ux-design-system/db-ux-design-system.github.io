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
	selector: 'app-error-state-invitation',
	standalone: true,
	imports: [DBButton, DBHeadingH2, DBIcon, DBParagraph, DBStack, DBTextGroup],
	styleUrl: './error-state-invitation.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-stack gap="large" alignment="center">
			<db-icon
				class="error-state-invitation-icon"
				icon="exclamation_mark_circle"
				weight="48"
			></db-icon>
			<db-text-group class="error-state-invitation-text" alignment="center">
				<db-heading-h-2 visualSize="h5">Invalid invitation</db-heading-h-2>
				<db-paragraph>This invitation has expired or is no longer valid.</db-paragraph>
			</db-text-group>
			<db-button type="button" variant="filled" (click)="login.emit()">Continue to login</db-button>
		</db-stack>
	`,
})
export class ErrorStateInvitationComponent {
	readonly login = output<void>();
}
