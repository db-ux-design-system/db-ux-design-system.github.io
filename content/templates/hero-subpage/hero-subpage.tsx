import {
	DBButton,
	DBHeadingH1,
	DBParagraph,
	DBSection,
	DBStack,
} from '@db-ux/react-core-components';
type HeroSubpageProps = {
	onPrimaryAction?: () => void;
	onSecondaryAction?: () => void;
};
export default function HeroSubpage({ onPrimaryAction, onSecondaryAction }: HeroSubpageProps) {
	return (
		<DBSection spacing="large" width="medium">
			<DBStack gap="large" alignment="start">
				<DBHeadingH1>Business travel</DBHeadingH1>
				<DBParagraph size="lg">
					Book, manage and bill trips for your whole team in one account.
				</DBParagraph>
				<DBStack direction="row" gap="small" wrap>
					<DBButton type="button" variant="brand" onClick={onPrimaryAction}>
						Create account
					</DBButton>
					<DBButton type="button" variant="filled" onClick={onSecondaryAction}>
						Compare plans
					</DBButton>
				</DBStack>
			</DBStack>
		</DBSection>
	);
}
