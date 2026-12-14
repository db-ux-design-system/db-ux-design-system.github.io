import { Component } from '@angular/core';
import { DBHeadingH1, DBParagraph, DBSection, DBTextGroup } from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-travel-policy',
	standalone: true,
	imports: [DBHeadingH1, DBParagraph, DBSection, DBTextGroup],
	template: `
		<db-section spacing="medium" width="medium">
			<db-text-group class="page-vertical-navigation-text" [textSpacing]="true">
				<db-heading-h-1>Travel policy</db-heading-h-1>
				<db-paragraph>
					The travel policy applies to all business trips. It describes which tickets you can book,
					who approves a trip and how you submit your expenses.
				</db-paragraph>
				<db-paragraph>
					Book second class for trips under four hours. For longer trips, first class is allowed if
					your manager approves it in advance.
				</db-paragraph>
				<db-paragraph>
					Submit your receipts within 30 days after the trip. Late receipts can only be reimbursed
					with an approval from the finance team.
				</db-paragraph>
			</db-text-group>
		</db-section>
	`,
})
export class TravelPolicyComponent {}
