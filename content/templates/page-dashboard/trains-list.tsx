import {
	DBBadge,
	DBCard,
	DBHeadingH2,
	DBHeadingH3,
	DBParagraph,
	DBStack,
} from '@db-ux/react-core-components';

type Train = {
	connection: string;
	load: string;
	departure: string;
	status: { label: string; semantic: 'successful' | 'informational' | 'warning' | 'critical' };
};

const trains: Train[] = [
	{
		connection: 'ICE 101 Hamburg–Berlin',
		load: '82%',
		departure: '08:42',
		status: { label: 'On time', semantic: 'successful' },
	},
	{
		connection: 'ICE 704 Munich–Frankfurt',
		load: '96%',
		departure: '09:15',
		status: { label: 'High load', semantic: 'warning' },
	},
	{
		connection: 'IC 2013 Cologne–Stuttgart',
		load: '71%',
		departure: '09:40',
		status: { label: 'Delayed', semantic: 'critical' },
	},
	{
		connection: 'RE 7 Kiel–Hamburg',
		load: '45%',
		departure: '10:05',
		status: { label: 'On time', semantic: 'successful' },
	},
];

export default function TrainsList() {
	return (
		<DBStack gap="small">
			<DBHeadingH2 id="page-dashboard-trains-heading" visualSize="h4">
				Trains in focus
			</DBHeadingH2>
			<DBParagraph size="sm">
				Selected connections with their current operational status
			</DBParagraph>
			{/* A list instead of the Table component: Table is still a concept and templates use
			    only components that are available in code. Each train is a Card of its own. */}
			<ul className="page-dashboard-trains" aria-labelledby="page-dashboard-trains-heading">
				{trains.map(({ connection, load, departure, status }) => (
					<li key={connection}>
						<DBCard spacing="small" className="page-dashboard-train">
							<DBHeadingH3 visualSize="p-medium">{connection}</DBHeadingH3>
							<DBParagraph size="sm">Load {load}</DBParagraph>
							<DBParagraph size="sm">Departure {departure}</DBParagraph>
							<DBBadge semantic={status.semantic}>{status.label}</DBBadge>
						</DBCard>
					</li>
				))}
			</ul>
		</DBStack>
	);
}
