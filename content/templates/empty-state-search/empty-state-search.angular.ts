import { Component, input, output, ViewEncapsulation } from '@angular/core';
import {
	DBButton,
	DBHeadingH2,
	DBIcon,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-empty-state-search',
	standalone: true,
	imports: [DBButton, DBHeadingH2, DBIcon, DBParagraph, DBStack, DBTextGroup],
	styleUrl: './empty-state-search.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-stack gap="large" alignment="center">
			<db-icon class="empty-state-search-icon" icon="magnifying_glass" weight="48"></db-icon>
			<!-- role="status" announces the result when it replaces the list after a search -->
			<db-text-group class="empty-state-search-text" alignment="center" role="status">
				<db-heading-h-2 visualSize="h5">No entry found</db-heading-h-2>
				<db-paragraph>
					Your search “{{ searchTerm() }}” did not match any entry. Please try again.
				</db-paragraph>
			</db-text-group>
			<db-button type="button" variant="filled" icon="cross" (click)="clear.emit()"
				>Clear search</db-button
			>
		</db-stack>
	`,
})
export class EmptyStateSearchComponent {
	readonly searchTerm = input('XYZ');
	readonly clear = output<void>();
}
