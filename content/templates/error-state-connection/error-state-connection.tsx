import {
	DBButton,
	DBHeadingH2,
	DBIcon,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/react-core-components';
import './error-state-connection.css';

type ErrorStateConnectionProps = {
	onRetry?: () => void;
};

export default function ErrorStateConnection({ onRetry }: ErrorStateConnectionProps) {
	// role="alert" announces the error when it replaces the content after a failed request
	return (
		<DBStack gap="large" alignment="center" role="alert">
			<DBIcon className="error-state-connection-icon" icon="wifi_disabled" weight="48" />
			<DBTextGroup className="error-state-connection-text" alignment="center">
				<DBHeadingH2 visualSize="h5">Connection lost</DBHeadingH2>
				<DBParagraph>
					We couldn’t connect to the server. Please check your internet connection and try again.
				</DBParagraph>
			</DBTextGroup>
			<DBButton type="button" variant="filled" onClick={onRetry}>
				Try again
			</DBButton>
		</DBStack>
	);
}
