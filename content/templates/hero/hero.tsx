import {
	DBButton,
	DBHeadingH1,
	DBParagraph,
	DBSection,
	DBStack,
} from '@db-ux/react-core-components';
import './hero.css';
type HeroProps = {
	onPrimaryAction?: () => void;
	onSecondaryAction?: () => void;
};
export default function Hero({ onPrimaryAction, onSecondaryAction }: HeroProps) {
	return (
		<DBSection spacing="large" width="medium">
			<DBStack className="hero-content" gap="large" alignment="center">
				<DBHeadingH1>Travel across Germany</DBHeadingH1>
				<DBParagraph size="lg">
					Plan your journey, book tickets and get live updates in one app.
				</DBParagraph>
				<DBStack direction="row" gap="small" wrap justifyContent="center">
					<DBButton type="button" variant="brand" onClick={onPrimaryAction}>
						Plan journey
					</DBButton>
					<DBButton type="button" variant="filled" onClick={onSecondaryAction}>
						View offers
					</DBButton>
				</DBStack>
			</DBStack>
		</DBSection>
	);
}
