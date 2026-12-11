import { DBFooter, DBFooterContent, DBFooterMeta, DBLink } from '@db-ux/react-core-components';

export default function PageContentFooter() {
	return (
		<DBFooter>
			<DBFooterContent>
				<nav aria-label="Footer">
					<ul>
						<li>
							<DBLink href="/help">Help</DBLink>
						</li>
						<li>
							<DBLink href="/contact">Contact</DBLink>
						</li>
						<li>
							<DBLink href="/accessibility">Accessibility</DBLink>
						</li>
					</ul>
				</nav>
			</DBFooterContent>
			<DBFooterMeta copyright="Deutsche Bahn AG">
				<DBLink href="/imprint">Imprint</DBLink>
				<DBLink href="/privacy">Privacy</DBLink>
			</DBFooterMeta>
		</DBFooter>
	);
}
