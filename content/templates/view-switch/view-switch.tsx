import { useState } from 'react';
import { DBButton, DBCard, DBStack, DBTooltip } from '@db-ux/react-core-components';

type View = 'grid' | 'list';

const views = [
	{ value: 'grid', icon: 'grid', label: 'Grid view' },
	{ value: 'list', icon: 'list', label: 'List view' },
] as const;

type ViewSwitchProps = {
	/** View selected initially */
	view?: View;
	onViewChange?: (view: View) => void;
};

export default function ViewSwitch({ view = 'grid', onViewChange }: ViewSwitchProps) {
	const [selectedView, setSelectedView] = useState<View>(view);

	const selectView = (nextView: View) => {
		setSelectedView(nextView);
		onViewChange?.(nextView);
	};

	return (
		<DBCard spacing="none">
			{/* The group names both buttons, aria-pressed marks the selected view */}
			<DBStack direction="row" gap="none" role="group" aria-label="View">
				{views.map((item) => (
					<DBButton
						key={item.value}
						type="button"
						variant={selectedView === item.value ? 'filled' : 'ghost'}
						icon={item.icon}
						noText
						aria-pressed={selectedView === item.value}
						onClick={() => selectView(item.value)}
					>
						{item.label}
						<DBTooltip variant="label">{item.label}</DBTooltip>
					</DBButton>
				))}
			</DBStack>
		</DBCard>
	);
}
