import { Component, output } from '@angular/core';
import { DBButton, DBHeadingH1, DBParagraph, DBSection, DBStack } from '@db-ux/ngx-core-components';
@Component({
	selector: 'app-hero-subpage',
	standalone: true,
	imports: [DBButton, DBHeadingH1, DBParagraph, DBSection, DBStack],
	template: `
		<db-section spacing="large" width="medium">
			<db-stack gap="large" alignment="start">
				<db-heading-h-1>Business travel</db-heading-h-1>
				<db-paragraph size="lg">
					Book, manage and bill trips for your whole team in one account.
				</db-paragraph>
				<db-stack direction="row" gap="small" [wrap]="true">
					<db-button type="button" variant="brand" (click)="primaryAction.emit()">
						Create account
					</db-button>
					<db-button type="button" variant="filled" (click)="secondaryAction.emit()">
						Compare plans
					</db-button>
				</db-stack>
			</db-stack>
		</db-section>
	`,
})
export class HeroSubpageComponent {
	readonly primaryAction = output<void>();
	readonly secondaryAction = output<void>();
}
