import {
	DBFooter,
	DBFooterContent,
	DBFooterMeta,
	DBHeadingH2,
	DBLink,
	DBParagraph,
} from '@db-ux/react-core-components';
import './footer-social.css';

const linkGroups = [
	{
		id: 'footer-social-service',
		heading: 'Service',
		links: [
			{ label: 'Help and contact', href: '/help' },
			{ label: 'Accessibility', href: '/accessibility' },
			{ label: 'Feedback', href: '/feedback' },
		],
	},
	{
		id: 'footer-social-company',
		heading: 'Company',
		links: [
			{ label: 'About us', href: '/about' },
			{ label: 'Careers', href: '/careers' },
			{ label: 'Press', href: '/press' },
		],
	},
	{
		id: 'footer-social-resources',
		heading: 'Resources',
		links: [
			{ label: 'Documentation', href: '/documentation' },
			{ label: 'Downloads', href: '/downloads' },
			{ label: 'Release notes', href: '/release-notes' },
		],
	},
];

const socialLinks = [
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/deutsche-bahn-ag/' },
	{ label: 'Instagram', href: 'https://www.instagram.com/deutschebahn/' },
	{ label: 'Facebook', href: 'https://www.facebook.com/DeutscheBahn/' },
	{ label: 'Threads', href: 'https://www.threads.com/@deutschebahn' },
];

// The language switch is a link to the same page in the other language
const languages = [
	{ label: 'English', lang: 'en', href: '/en', current: true },
	{ label: 'Deutsch', lang: 'de', href: '/de', current: false },
];

const legalLinks = [
	{ label: 'Imprint', href: '/imprint' },
	{ label: 'Privacy', href: '/privacy' },
	{ label: 'Terms of use', href: '/terms' },
];

export default function FooterSocial() {
	return (
		<DBFooter>
			<DBFooterContent>
				<div className="footer-social-content">
					{/* Brand with a short claim, like the start of the page */}
					<div className="footer-social-brand">
						<DBParagraph size="lg">
							<strong>Deutsche Bahn</strong>
						</DBParagraph>
						<DBParagraph size="sm">Travel by train across Germany and Europe.</DBParagraph>
					</div>
					<div className="footer-social-groups">
						{linkGroups.map((group) => (
							// Each group is its own navigation, named by its heading
							<nav key={group.id} className="footer-social-group" aria-labelledby={group.id}>
								<DBHeadingH2 id={group.id} visualSize="h6">
									{group.heading}
								</DBHeadingH2>
								<ul className="footer-social-list">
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
						<nav className="footer-social-group" aria-labelledby="footer-social-media">
							<DBHeadingH2 id="footer-social-media" visualSize="h6">
								Social Media
							</DBHeadingH2>
							<ul className="footer-social-list">
								{socialLinks.map((link) => (
									<li key={link.href}>
										<DBLink
											href={link.href}
											content="external"
											target="_blank"
											referrerPolicy="no-referrer"
											wrap
										>
											{link.label}
										</DBLink>
									</li>
								))}
							</ul>
						</nav>
						<nav className="footer-social-group" aria-labelledby="footer-social-language">
							<DBHeadingH2 id="footer-social-language" visualSize="h6">
								Language
							</DBHeadingH2>
							<ul className="footer-social-list">
								{languages.map((language) => (
									<li key={language.lang}>
										<DBLink
											href={language.href}
											lang={language.lang}
											hrefLang={language.lang}
											aria-current={language.current ? 'true' : undefined}
											showIcon={false}
										>
											{language.label}
										</DBLink>
									</li>
								))}
							</ul>
						</nav>
					</div>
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
