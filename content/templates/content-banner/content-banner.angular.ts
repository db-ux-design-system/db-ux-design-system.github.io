import { Component, input, ViewEncapsulation } from '@angular/core';
import { DBCard, DBHeadingH2, DBLink, DBParagraph, DBStack } from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-content-banner',
	standalone: true,
	imports: [DBCard, DBHeadingH2, DBLink, DBParagraph, DBStack],
	styleUrl: './content-banner.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<div class="content-banner">
			<db-card spacing="none">
				<div class="content-banner-layout" [attr.data-flip]="flip()">
					<div class="content-banner-text">
						<db-stack gap="medium" alignment="start">
							<db-paragraph size="sm">
								<strong>BahnCard</strong>
							</db-paragraph>
							<db-heading-h-2 visualSize="h3">Save on every trip</db-heading-h-2>
							<db-paragraph>Get up to 50 % off the flexible fare for a whole year.</db-paragraph>
							<db-link href="#bahncard" content="internal">Compare BahnCards</db-link>
						</db-stack>
					</div>
					<!-- Placeholder for an image. Use alt="" when the image is decorative. -->
					<div class="content-banner-visual"></div>
				</div>
			</db-card>
		</div>
	`,
})
export class ContentBannerComponent {
	/** Shows the visual before the text from tablet width on. */
	readonly flip = input(false);
}
