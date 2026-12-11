import { useEffect, useState } from 'react';
import { DBButton, DBTooltip } from '@db-ux/react-core-components';

type ColorMode = 'light' | 'dark';

/** Mode set on the page, otherwise the mode of the operating system */
const getInitialMode = (): ColorMode => {
	const mode = document.documentElement.dataset.mode;
	if (mode === 'light' || mode === 'dark') return mode;
	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

type ColorModeSwitchProps = {
	onModeChange?: (mode: ColorMode) => void;
};

export default function ColorModeSwitch({ onModeChange }: ColorModeSwitchProps) {
	const [mode, setMode] = useState<ColorMode>('light');

	// Read the mode after mounting, the document is not available during server rendering
	useEffect(() => setMode(getInitialMode()), []);

	const isDark = mode === 'dark';

	const toggleMode = () => {
		const nextMode: ColorMode = isDark ? 'light' : 'dark';
		document.documentElement.dataset.mode = nextMode;
		setMode(nextMode);
		onModeChange?.(nextMode);
	};

	return (
		// The name stays "Dark Mode", aria-pressed announces whether it is on
		<DBButton
			type="button"
			variant="ghost"
			icon={isDark ? 'sun' : 'moon'}
			noText
			aria-pressed={isDark}
			onClick={toggleMode}
		>
			Dark Mode
			<DBTooltip variant="label">Dark Mode</DBTooltip>
		</DBButton>
	);
}
