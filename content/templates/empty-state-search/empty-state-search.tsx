import {
	DBButton,
	DBHeadingH2,
	DBIcon,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/react-core-components';
import './empty-state-search.css';

type EmptyStateSearchProps = {
	searchTerm?: string;
	onClear?: () => void;
};

export default function EmptyStateSearch({ searchTerm = 'XYZ', onClear }: EmptyStateSearchProps) {
	return (
		<DBStack gap="large" alignment="center">
			<DBIcon className="empty-state-search-icon" icon="magnifying_glass" weight="48" />
			{/* role="status" announces the result when it replaces the list after a search */}
			<DBTextGroup className="empty-state-search-text" alignment="center" role="status">
				<DBHeadingH2 visualSize="h5">No entry found</DBHeadingH2>
				<DBParagraph>
					Your search “{searchTerm}” did not match any entry. Please try again.
				</DBParagraph>
			</DBTextGroup>
			<DBButton type="button" variant="filled" icon="cross" onClick={onClear}>
				Clear search
			</DBButton>
		</DBStack>
	);
}
