import {
	DBButton,
	DBHeadingH2,
	DBIcon,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/react-core-components';
import './empty-state-files.css';

type EmptyStateFilesProps = {
	onCreate?: () => void;
};

export default function EmptyStateFiles({ onCreate }: EmptyStateFilesProps) {
	return (
		<DBStack gap="large" alignment="center">
			<DBIcon className="empty-state-files-icon" icon="document" weight="48" />
			<DBTextGroup className="empty-state-files-text" alignment="center">
				<DBHeadingH2 visualSize="h5">No files found</DBHeadingH2>
				<DBParagraph>No files have been created yet.</DBParagraph>
			</DBTextGroup>
			<DBButton type="button" variant="filled" icon="plus" onClick={onCreate}>
				New document
			</DBButton>
		</DBStack>
	);
}
