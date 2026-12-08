import {
	DBControlPanelBrand,
	DBControlPanelDesktop,
	DBControlPanelMobile,
	DBControlPanelNavigation,
	DBControlPanelNavigationItem,
	DBControlPanelNavigationItemGroup,
	DBShell,
	DBShellContent,
} from '@db-ux/react-core-components';
import TravelPolicy from './travel-policy';
import './page-vertical-navigation.css';

export default function PageVerticalNavigation() {
	// Desktop and mobile Control Panel show the same brand and navigation
	const brand = <DBControlPanelBrand>Product Name</DBControlPanelBrand>;
	const navigation = (
		<DBControlPanelNavigation aria-label="Main navigation" variant="drilldown">
			<DBControlPanelNavigationItem icon="house">
				<a href="/">Overview</a>
			</DBControlPanelNavigationItem>
			<DBControlPanelNavigationItemGroup icon="train" text="Trips" backButtonText="Back">
				<DBControlPanelNavigationItem>
					<a href="/trips/upcoming">Upcoming trips</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem>
					<a href="/trips/past">Past trips</a>
				</DBControlPanelNavigationItem>
				<DBControlPanelNavigationItem>
					<a href="/trips/requests">Requests</a>
				</DBControlPanelNavigationItem>
			</DBControlPanelNavigationItemGroup>
			<DBControlPanelNavigationItem icon="document">
				<a href="/policy" aria-current="page">
					Travel policy
				</a>
			</DBControlPanelNavigationItem>
			<DBControlPanelNavigationItem icon="line_chart">
				<a href="/reports">Reports</a>
			</DBControlPanelNavigationItem>
			<DBControlPanelNavigationItem icon="persons">
				<a href="/team">Team</a>
			</DBControlPanelNavigationItem>
		</DBControlPanelNavigation>
	);

	return (
		<DBShell controlPanelDesktopPosition="left">
			<DBControlPanelDesktop brand={brand}>{navigation}</DBControlPanelDesktop>
			<DBControlPanelMobile burgerMenuLabel="Menu" brand={brand}>
				{navigation}
			</DBControlPanelMobile>
			<DBShellContent>
				<TravelPolicy />
			</DBShellContent>
		</DBShell>
	);
}
