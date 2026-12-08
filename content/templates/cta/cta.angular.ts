import { Component, output, ViewEncapsulation } from '@angular/core';
import { DBButton, DBCard, DBHeadingH2, DBSection, DBStack } from '@db-ux/ngx-core-components';
@Component({
	selector: 'app-cta',
	standalone: true,
	imports: [DBButton, DBCard, DBHeadingH2, DBSection, DBStack],
	styleUrl: './cta.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-section spacing="large" width="medium">
			<db-card spacing="large">
				<db-stack className="cta-content" gap="large" alignment="center">
					<db-heading-h-2>Ready to travel?</db-heading-h-2>
					<db-stack direction="row" gap="small" [wrap]="true" justifyContent="center">
						<db-button type="button" variant="brand" (click)="primaryAction.emit()">
							Book ticket
						</db-button>
						<db-button type="button" variant="filled" (click)="secondaryAction.emit()">
							Get the app
						</db-button>
					</db-stack>
				</db-stack>
			</db-card>
		</db-section>
	`,
})
export class CtaComponent {
	readonly primaryAction = output<void>();
	readonly secondaryAction = output<void>();
}
