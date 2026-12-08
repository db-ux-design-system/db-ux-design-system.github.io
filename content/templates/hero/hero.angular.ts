import { Component, output, ViewEncapsulation } from '@angular/core';
import { DBButton, DBHeadingH1, DBParagraph, DBSection, DBStack } from '@db-ux/ngx-core-components';
@Component({
	selector: 'app-hero',
	standalone: true,
	imports: [DBButton, DBHeadingH1, DBParagraph, DBSection, DBStack],
	styleUrl: './hero.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-section spacing="large" width="medium">
			<db-stack className="hero-content" gap="large" alignment="center">
				<db-heading-h-1>Travel across Germany</db-heading-h-1>
				<db-paragraph size="lg">
					Plan your journey, book tickets and get live updates in one app.
				</db-paragraph>
				<db-stack direction="row" gap="small" [wrap]="true" justifyContent="center">
					<db-button type="button" variant="brand" (click)="primaryAction.emit()">
						Plan journey
					</db-button>
					<db-button type="button" variant="filled" (click)="secondaryAction.emit()">
						View offers
					</db-button>
				</db-stack>
			</db-stack>
		</db-section>
	`,
})
export class HeroComponent {
	readonly primaryAction = output<void>();
	readonly secondaryAction = output<void>();
}
