<script setup lang="ts">
import { DBCard, DBHeadingH2, DBLink, DBParagraph, DBStack } from '@db-ux/v-core-components';
import './content-banner.css';

withDefaults(
	defineProps<{
		/** Shows the visual before the text from tablet width on. */
		flip?: boolean;
	}>(),
	{ flip: false },
);
</script>

<template>
	<div class="content-banner">
		<DBCard spacing="none">
			<div class="content-banner-layout" :data-flip="flip">
				<div class="content-banner-text">
					<DBStack gap="medium" alignment="start">
						<DBParagraph size="sm">
							<strong>BahnCard</strong>
						</DBParagraph>
						<DBHeadingH2 visual-size="h3">Save on every trip</DBHeadingH2>
						<DBParagraph> Get up to 50 % off the flexible fare for a whole year. </DBParagraph>
						<DBLink href="#bahncard" content="internal">Compare BahnCards</DBLink>
					</DBStack>
				</div>
				<!-- Placeholder for an image. Use alt="" when the image is decorative. -->
				<div class="content-banner-visual" />
			</div>
		</DBCard>
	</div>
</template>
