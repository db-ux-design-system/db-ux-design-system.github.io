import {
	DBButton,
	DBControlPanelActions1,
	DBControlPanelActions2,
	DBControlPanelBrand,
	DBControlPanelDesktop,
	DBControlPanelMobile,
	DBControlPanelNavigation,
	DBControlPanelNavigationItem,
	DBControlPanelNavigationItemGroup,
	DBShell,
	DBShellContent,
	DBShellSubNavigation,
	DBTooltip,
} from '@db-ux/react-core-components';
import GuideArticle from './guide-article';
import './page-documentation.css';

const guides = [
	{ href: '/guides/getting-started', label: 'Getting started' },
	{ href: '/guides/search', label: 'Search connections' },
	{ href: '/guides/booking', label: 'Book a trip' },
	{ href: '/guides/changes', label: 'Change a booking' },
	{ href: '/guides/expenses', label: 'Submit expenses' },
	{ href: '/guides/policy', label: 'Travel policy' },
];
const currentGuide = '/guides/expenses';

export default function PageDocumentation() {
	const brand = <DBControlPanelBrand>Product Name</DBControlPanelBrand>;
	const guideItems = guides.map(({ href, label }) => (
		<DBControlPanelNavigationItem key={href}>
			<a href={href} aria-current={href === currentGuide ? 'page' : undefined}>
				{label}
			</a>
		</DBControlPanelNavigationItem>
	));
	const actions1 = (
		<DBControlPanelActions1>
			<DBButton type="button" variant="ghost" icon="magnifying_glass" noText>
				Search
				<DBTooltip variant="label">Search</DBTooltip>
			</DBButton>
			<DBButton type="button" variant="ghost" icon="person" noText>
				Account
				<DBTooltip variant="label">Account</DBTooltip>
			</DBButton>
		</DBControlPanelActions1>
	);
	const actions2 = (
		<DBControlPanelActions2>
			<DBButton type="button" variant="brand">
				Get started
			</DBButton>
		</DBControlPanelActions2>
	);

	return (
		// The Sub Navigation is hidden on mobile. There, the guides sit in the mobile
		// Control Panel as a second level of the main navigation instead.
		<DBShell subNavigationDesktopPosition="left" subNavigationMobilePosition="none">
			<DBControlPanelDesktop brand={brand} actions1={actions1} actions2={actions2}>
				<DBControlPanelNavigation aria-label="Main navigation">
					<DBControlPanelNavigationItem>
						<a href="/">Overview</a>
					</DBControlPanelNavigationItem>
					{/* Active marks the section of the current page */}
					<DBControlPanelNavigationItem active>
						<a href="/guides">Guides</a>
					</DBControlPanelNavigationItem>
					<DBControlPanelNavigationItem>
						<a href="/support">Support</a>
					</DBControlPanelNavigationItem>
				</DBControlPanelNavigation>
			</DBControlPanelDesktop>
			<DBControlPanelMobile
				burgerMenuLabel="Menu"
				brand={brand}
				actions1={actions1}
				actions2={actions2}
			>
				<DBControlPanelNavigation aria-label="Main navigation" variant="drilldown">
					<DBControlPanelNavigationItem>
						<a href="/">Overview</a>
					</DBControlPanelNavigationItem>
					<DBControlPanelNavigationItemGroup text="Guides" backButtonText="Back" active expanded>
						{guideItems}
					</DBControlPanelNavigationItemGroup>
					<DBControlPanelNavigationItem>
						<a href="/support">Support</a>
					</DBControlPanelNavigationItem>
				</DBControlPanelNavigation>
			</DBControlPanelMobile>
			<DBShellSubNavigation aria-label="Guides">
				<DBControlPanelNavigation aria-label="Guides" variant="tree">
					{guideItems}
				</DBControlPanelNavigation>
			</DBShellSubNavigation>
			<DBShellContent>
				<GuideArticle />
			</DBShellContent>
		</DBShell>
	);
}
