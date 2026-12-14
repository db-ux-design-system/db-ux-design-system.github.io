import {
	DBFooter,
	DBFooterContent,
	DBFooterMeta,
	DBHeadingH2,
	DBLink,
} from '@db-ux/react-core-components';
import './footer-default.css';

const linkGroups = [
	{
		id: 'footer-default-service',
		heading: 'Service',
		links: [
			{ label: 'Help and contact', href: '/help' },
			{ label: 'Accessibility', href: '/accessibility' },
			{ label: 'Feedback', href: '/feedback' },
		],
	},
	{
		id: 'footer-default-company',
		heading: 'Company',
		links: [
			{ label: 'About us', href: '/about' },
			{ label: 'Careers', href: '/careers' },
			{ label: 'Press', href: '/press' },
		],
	},
	{
		id: 'footer-default-resources',
		heading: 'Resources',
		links: [
			{ label: 'Documentation', href: '/documentation' },
			{ label: 'Downloads', href: '/downloads' },
			{ label: 'Release notes', href: '/release-notes' },
		],
	},
];

const legalLinks = [
	{ label: 'Imprint', href: '/imprint' },
	{ label: 'Privacy', href: '/privacy' },
	{ label: 'Terms of use', href: '/terms' },
];

export default function FooterDefault() {
	return (
		<DBFooter>
			<DBFooterContent>
				<div className="footer-default-groups">
					{linkGroups.map((group) => (
						// Each group is its own navigation, named by its heading
						<nav key={group.id} className="footer-default-group" aria-labelledby={group.id}>
							<DBHeadingH2 id={group.id} visualSize="h6">
								{group.heading}
							</DBHeadingH2>
							<ul className="footer-default-list">
								{group.links.map((link) => (
									<li key={link.href}>
										<DBLink href={link.href} showIcon={false} wrap>
											{link.label}
										</DBLink>
									</li>
								))}
							</ul>
						</nav>
					))}
				</div>
			</DBFooterContent>
			<DBFooterMeta copyright="Deutsche Bahn AG">
				<nav aria-label="Legal">
					<ul>
						{legalLinks.map((link) => (
							<li key={link.href}>
								<DBLink href={link.href} variant="inline" size="small">
									{link.label}
								</DBLink>
							</li>
						))}
					</ul>
				</nav>
			</DBFooterMeta>
		</DBFooter>
	);
}
