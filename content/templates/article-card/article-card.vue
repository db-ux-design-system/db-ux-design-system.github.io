<script setup lang="ts">
import { DBCard, DBHeadingH2, DBLink, DBParagraph, DBStack, DBTag } from '@db-ux/v-core-components';
import './article-card.css';
</script>

<template>
	<article class="article-card">
		<DBCard spacing="none">
			<div class="article-card-layout">
				<!-- Placeholder for an image. Use alt="" when the image is decorative. -->
				<div class="article-card-visual" />
				<div class="article-card-text">
					<DBStack gap="medium" alignment="start">
						<DBTag emphasis="weak">Sustainability</DBTag>
						<DBHeadingH2 visual-size="h3">How rail travel cuts emissions</DBHeadingH2>
						<DBParagraph>
							A train journey produces far less CO₂ than the same trip by car or plane.
						</DBParagraph>
						<DBParagraph size="sm">
							<time datetime="2026-05-12">12 May 2026</time> · Editorial team
						</DBParagraph>
						<DBLink href="#rail-emissions" content="internal">Read article</DBLink>
					</DBStack>
				</div>
			</div>
		</DBCard>
	</article>
</template>
