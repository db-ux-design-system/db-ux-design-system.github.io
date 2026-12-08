import {
	DBButton,
	DBHeadingH2,
	DBIcon,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/react-core-components';
import './error-state-invitation.css';

type ErrorStateInvitationProps = {
	onLogin?: () => void;
};

export default function ErrorStateInvitation({ onLogin }: ErrorStateInvitationProps) {
	return (
		<DBStack gap="large" alignment="center">
			<DBIcon className="error-state-invitation-icon" icon="exclamation_mark_circle" weight="48" />
			<DBTextGroup className="error-state-invitation-text" alignment="center">
				<DBHeadingH2 visualSize="h5">Invalid invitation</DBHeadingH2>
				<DBParagraph>This invitation has expired or is no longer valid.</DBParagraph>
			</DBTextGroup>
			<DBButton type="button" variant="filled" onClick={onLogin}>
				Continue to login
			</DBButton>
		</DBStack>
	);
}
