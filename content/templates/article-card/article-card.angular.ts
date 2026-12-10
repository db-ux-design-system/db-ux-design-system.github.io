import { Component, ViewEncapsulation } from '@angular/core';
import {
	DBCard,
	DBHeadingH2,
	DBLink,
	DBParagraph,
	DBStack,
	DBTag,
} from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-article-card',
	standalone: true,
	imports: [DBCard, DBHeadingH2, DBLink, DBParagraph, DBStack, DBTag],
	styleUrl: './article-card.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<article class="article-card">
			<db-card spacing="none">
				<div class="article-card-layout">
					<!-- Placeholder for an image. Use alt="" when the image is decorative. -->
					<div class="article-card-visual"></div>
					<div class="article-card-text">
						<db-stack gap="medium" alignment="start">
							<db-tag emphasis="weak">Sustainability</db-tag>
							<db-heading-h-2 visualSize="h3">How rail travel cuts emissions</db-heading-h-2>
							<db-paragraph>
								A train journey produces far less CO₂ than the same trip by car or plane.
							</db-paragraph>
							<db-paragraph size="sm">
								<time datetime="2026-05-12">12 May 2026</time> · Editorial team
							</db-paragraph>
							<db-link href="#rail-emissions" content="internal">Read article</db-link>
						</db-stack>
					</div>
				</div>
			</db-card>
		</article>
	`,
})
export class ArticleCardComponent {}
