import { DBBadge, DBCard, DBHeadingH2, DBParagraph, DBStack } from '@db-ux/react-core-components';

type Kpi = {
	title: string;
	value: string;
	description: string;
	status: { label: string; semantic: 'successful' | 'informational' | 'warning' | 'critical' };
};

const kpis: Kpi[] = [
	{
		title: 'Punctuality',
		value: '93%',
		description: 'Arrivals within the time window',
		status: { label: 'On target', semantic: 'successful' },
	},
	{
		title: 'Connections',
		value: '1,248',
		description: 'Active trips today',
		status: { label: 'Normal', semantic: 'informational' },
	},
	{
		title: 'Disruptions',
		value: '7',
		description: 'Open operational notices',
		status: { label: 'Watch', semantic: 'warning' },
	},
];

export default function KpiCards() {
	return (
		<div className="page-dashboard-kpis">
			{kpis.map(({ title, value, description, status }) => (
				<DBCard key={title} spacing="small">
					<DBStack gap="small">
						<DBStack direction="row" justifyContent="space-between" alignment="center">
							<DBHeadingH2 visualSize="p-small">{title}</DBHeadingH2>
							<DBBadge semantic={status.semantic}>{status.label}</DBBadge>
						</DBStack>
						<p className="page-dashboard-kpi-value">{value}</p>
						<DBParagraph size="sm">{description}</DBParagraph>
					</DBStack>
				</DBCard>
			))}
		</div>
	);
}
