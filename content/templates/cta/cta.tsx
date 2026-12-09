import { DBButton, DBCard, DBHeadingH2, DBSection, DBStack } from '@db-ux/react-core-components';
import './cta.css';
type CtaProps = {
	onPrimaryAction?: () => void;
	onSecondaryAction?: () => void;
};
export default function Cta({ onPrimaryAction, onSecondaryAction }: CtaProps) {
	return (
		<DBSection spacing="large" width="medium">
			<DBCard spacing="large">
				<DBStack className="cta-content" gap="large" alignment="center">
					<DBHeadingH2>Ready to travel?</DBHeadingH2>
					<DBStack direction="row" gap="small" wrap justifyContent="center">
						<DBButton type="button" variant="brand" onClick={onPrimaryAction}>
							Book ticket
						</DBButton>
						<DBButton type="button" variant="filled" onClick={onSecondaryAction}>
							Get the app
						</DBButton>
					</DBStack>
				</DBStack>
			</DBCard>
		</DBSection>
	);
}
