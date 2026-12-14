import {
	DBHeadingH1,
	DBHeadingH2,
	DBParagraph,
	DBSection,
	DBTextGroup,
} from '@db-ux/react-core-components';

export default function GuideArticle() {
	return (
		<DBSection spacing="medium" width="medium">
			<DBTextGroup className="page-documentation-text" textSpacing>
				<DBHeadingH1>Submit expenses</DBHeadingH1>
				<DBParagraph>
					After a business trip, you submit your receipts in the expenses area. The finance team
					checks them and reimburses the amount with your next salary.
				</DBParagraph>
				<DBHeadingH2 visualSize="h4">Before you start</DBHeadingH2>
				<DBParagraph>
					Keep all receipts of the trip at hand, for example tickets, hotel invoices and taxi
					receipts. Photos or PDF files are accepted.
				</DBParagraph>
				<DBHeadingH2 visualSize="h4">Add a receipt</DBHeadingH2>
				<DBParagraph>
					Open the trip, choose “Add receipt” and upload the file. Enter the amount and the date,
					then send the expense for approval.
				</DBParagraph>
			</DBTextGroup>
		</DBSection>
	);
}
