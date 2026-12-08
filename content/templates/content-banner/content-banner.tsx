import { DBCard, DBHeadingH2, DBLink, DBParagraph, DBStack } from '@db-ux/react-core-components';
import './content-banner.css';

type ContentBannerProps = {
	/** Shows the visual before the text from tablet width on. */
	flip?: boolean;
};

export default function ContentBanner({ flip = false }: ContentBannerProps) {
	return (
		<div className="content-banner">
			<DBCard spacing="none">
				<div className="content-banner-layout" data-flip={flip}>
					<div className="content-banner-text">
						<DBStack gap="medium" alignment="start">
							<DBParagraph size="sm">
								<strong>BahnCard</strong>
							</DBParagraph>
							<DBHeadingH2 visualSize="h3">Save on every trip</DBHeadingH2>
							<DBParagraph>Get up to 50 % off the flexible fare for a whole year.</DBParagraph>
							<DBLink href="#bahncard" content="internal">
								Compare BahnCards
							</DBLink>
						</DBStack>
					</div>
					{/* Placeholder for an image. Use alt="" when the image is decorative. */}
					<div className="content-banner-visual" />
				</div>
			</DBCard>
		</div>
	);
}
