import {
	DBButton,
	DBControlPanelActions1,
	DBControlPanelActions2,
	DBControlPanelBrand,
	DBControlPanelDesktop,
	DBControlPanelMobile,
	DBControlPanelNavigation,
	DBControlPanelNavigationItem,
	DBHeadingH1,
	DBHeadingH2,
	DBParagraph,
	DBSection,
	DBShell,
	DBShellContent,
	DBStack,
	DBTooltip,
} from '@db-ux/react-core-components';
import PageContentFooter from './page-content-footer';
import FeatureCards from './feature-cards';
import './page-content.css';

export default function PageContent() {
	// Desktop and mobile Control Panel show the same brand, navigation and actions
	const brand = <DBControlPanelBrand>Product Name</DBControlPanelBrand>;
	const navigation = (
		<DBControlPanelNavigation aria-label="Main navigation">
			<DBControlPanelNavigationItem>
				<a href="/" aria-current="page">
					Overview
				</a>
			</DBControlPanelNavigationItem>
			<DBControlPanelNavigationItem>
				<a href="/services">Services</a>
			</DBControlPanelNavigationItem>
			<DBControlPanelNavigationItem>
				<a href="/pricing">Pricing</a>
			</DBControlPanelNavigationItem>
		</DBControlPanelNavigation>
	);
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
		<DBShell>
			<DBControlPanelDesktop brand={brand} actions1={actions1} actions2={actions2}>
				{navigation}
			</DBControlPanelDesktop>
			<DBControlPanelMobile
				burgerMenuLabel="Menu"
				brand={brand}
				actions1={actions1}
				actions2={actions2}
			>
				{navigation}
			</DBControlPanelMobile>
			<DBShellContent endSlot={<PageContentFooter />}>
				<DBSection spacing="medium" width="medium">
					<DBStack className="page-content-text" gap="medium">
						<DBHeadingH1>Plan business travel in one place</DBHeadingH1>
						<DBParagraph>
							Book trains, manage travel requests and keep an eye on costs. Everything your team
							needs for business travel is in one tool.
						</DBParagraph>
					</DBStack>
				</DBSection>
				<DBSection spacing="medium" width="medium">
					<DBStack gap="large">
						<DBStack className="page-content-text" gap="medium">
							<DBHeadingH2>What you can do</DBHeadingH2>
							<DBParagraph>Three features cover most of the daily work.</DBParagraph>
						</DBStack>
						<FeatureCards />
					</DBStack>
				</DBSection>
			</DBShellContent>
		</DBShell>
	);
}
