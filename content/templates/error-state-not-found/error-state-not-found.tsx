import {
	DBHeadingH2,
	DBIcon,
	DBLink,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/react-core-components';
import './error-state-not-found.css';

export default function ErrorStateNotFound() {
	return (
		<DBStack gap="large" alignment="center">
			<DBIcon className="error-state-not-found-icon" icon="question_mark_circle" weight="48" />
			<DBTextGroup className="error-state-not-found-text" alignment="center">
				<DBHeadingH2 visualSize="h5">Page not found</DBHeadingH2>
				<DBParagraph>Sorry, we couldn’t find this page (error 404).</DBParagraph>
			</DBTextGroup>
			{/* A link, because the action navigates to another page */}
			<DBLink href="/" content="internal">
				Go to home
			</DBLink>
		</DBStack>
	);
}
