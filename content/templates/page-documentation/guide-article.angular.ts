import { Component } from '@angular/core';
import {
	DBHeadingH1,
	DBHeadingH2,
	DBParagraph,
	DBSection,
	DBTextGroup,
} from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-guide-article',
	standalone: true,
	imports: [DBHeadingH1, DBHeadingH2, DBParagraph, DBSection, DBTextGroup],
	template: `
		<db-section spacing="medium" width="medium">
			<db-text-group class="page-documentation-text" [textSpacing]="true">
				<db-heading-h-1>Submit expenses</db-heading-h-1>
				<db-paragraph>
					After a business trip, you submit your receipts in the expenses area. The finance team
					checks them and reimburses the amount with your next salary.
				</db-paragraph>
				<db-heading-h-2 visualSize="h4">Before you start</db-heading-h-2>
				<db-paragraph>
					Keep all receipts of the trip at hand, for example tickets, hotel invoices and taxi
					receipts. Photos or PDF files are accepted.
				</db-paragraph>
				<db-heading-h-2 visualSize="h4">Add a receipt</db-heading-h-2>
				<db-paragraph>
					Open the trip, choose “Add receipt” and upload the file. Enter the amount and the date,
					then send the expense for approval.
				</db-paragraph>
			</db-text-group>
		</db-section>
	`,
})
export class GuideArticleComponent {}
