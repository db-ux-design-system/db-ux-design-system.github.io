import { Component, output, ViewEncapsulation } from '@angular/core';
import {
	DBButton,
	DBHeadingH2,
	DBIcon,
	DBParagraph,
	DBStack,
	DBTextGroup,
} from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-empty-state-files',
	standalone: true,
	imports: [DBButton, DBHeadingH2, DBIcon, DBParagraph, DBStack, DBTextGroup],
	styleUrl: './empty-state-files.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-stack gap="large" alignment="center">
			<db-icon class="empty-state-files-icon" icon="document" weight="48"></db-icon>
			<db-text-group class="empty-state-files-text" alignment="center">
				<db-heading-h-2 visualSize="h5">No files found</db-heading-h-2>
				<db-paragraph>No files have been created yet.</db-paragraph>
			</db-text-group>
			<db-button type="button" variant="filled" icon="plus" (click)="create.emit()"
				>New document</db-button
			>
		</db-stack>
	`,
})
export class EmptyStateFilesComponent {
	readonly create = output<void>();
}
