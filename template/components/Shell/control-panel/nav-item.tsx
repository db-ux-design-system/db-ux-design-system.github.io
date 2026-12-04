import {
	DBBadge,
	DBIcon,
	DBControlPanelNavigationItem,
	DBControlPanelNavigationItemGroup,
} from '@db-ux/react-core-components';
import { getAriaCurrent } from '@template/utils/client.utils.ts';
import { covers, getFirstChildPath, trimExtension } from '@template/utils/navigation.utils.ts';
import { useLanguage } from '@template/context/language-context';
import { toDeSlug, toEnSlug } from '@template/i18n/slug-mapping';

const getStatusBadge = (status?: string) => {
	if (!status || status === 'stable') return null;

	const config = {
		concept: { semantic: 'warning', label: 'Concept' },
		beta: { semantic: 'informational', label: 'Beta' },
		deprecated: { semantic: 'critical', label: 'Deprecated' },
		legacy: { semantic: 'warning', label: 'Legacy' },
		sub: { semantic: 'neutral', label: 'Sub' },
	}[status];

	if (!config) return null;

	return (
		<DBBadge semantic={config.semantic as any} size="small">
			{config.label}
		</DBBadge>
	);
};

const NavItem = ({
	path,
	title,
	titleDe,
	icon,
	iconTrailing,
	children,
	isSubNavigation,
	disabled,
	status,
	externalUrl,
	protected: isProtected,
	parentStatus,
}: NavigationItem & { parentStatus?: string }) => {
	const { language } = useLanguage();
	const displayTitle = language === 'de' && titleDe ? titleDe : title;
	const localePath = (p: string | undefined) => {
		if (!p) return p;
		const trimmed = trimExtension(p) ?? p;
		return language === 'de' ? `/de/${toDeSlug(trimmed)}` : trimmed;
	};
	// The lock sits in the end slot, which is outside the link and hidden from
	// assistive technology (DBIcon is aria-hidden). The link carries the hint as
	// visually hidden text, so it is part of the accessible name.
	const lockIcon = isProtected ? (
		<DBIcon icon="lock_closed" style={{ fontSize: '0.75em' }} />
	) : null;
	const protectedHint = isProtected ? (
		<span className="db-visually-hidden">
			{language === 'de' ? ' (Geschützter Inhalt)' : ' (Protected content)'}
		</span>
	) : null;

	if (externalUrl) {
		return (
			<DBControlPanelNavigationItem
				icon={icon}
				key={`router-leaf-${externalUrl}`}
				disabled={disabled ? true : undefined}
				endSlot={lockIcon}
			>
				<a href={externalUrl} target="_blank" rel="noopener noreferrer">
					{displayTitle}
					{protectedHint}
				</a>
			</DBControlPanelNavigationItem>
		);
	}

	const isActive =
		typeof window !== 'undefined' &&
		covers(
			{ path, title, icon, iconTrailing, children, isSubNavigation },
			'/' +
				toEnSlug(
					window.location.pathname
						.replace(/^\/de\//, '')
						.replace(/^\/de$/, '')
						.replace(/\/+$/, ''),
				),
		);

	if (isSubNavigation) {
		const target = path ?? getFirstChildPath(children);

		return (
			<DBControlPanelNavigationItem
				icon={icon}
				key={`router-leaf-${target ?? title}`}
				disabled={disabled}
				endSlot={lockIcon || getStatusBadge(status)}
			>
				<a href={localePath(target)} aria-current={isActive ? 'page' : undefined}>
					{displayTitle}
					{protectedHint}
				</a>
			</DBControlPanelNavigationItem>
		);
	}

	if (children && children.length > 0) {
		return (
			<DBControlPanelNavigationItemGroup
				text={displayTitle}
				endSlot={getStatusBadge(status)}
				key={`router-group-${path ?? title}`}
				aria-disabled={disabled ? 'true' : undefined}
				expanded={isActive}
				backButtonText={language === 'de' ? 'Zurück' : 'Back'}
			>
				{children.map((sub) => (
					<NavItem key={`router-sub-${sub.path ?? sub.title}`} {...sub} parentStatus={status} />
				))}
			</DBControlPanelNavigationItemGroup>
		);
	}

	// For leaf items inside a group: only show badge if it differs from parent
	const effectiveStatus = parentStatus && status === parentStatus ? undefined : status;

	return (
		<DBControlPanelNavigationItem
			icon={icon}
			key={`router-leaf-${path ?? title}`}
			disabled={disabled ? true : undefined}
			endSlot={lockIcon || getStatusBadge(effectiveStatus)}
		>
			<a href={localePath(path)} aria-current={getAriaCurrent(localePath(path))}>
				{displayTitle}
				{protectedHint}
			</a>
		</DBControlPanelNavigationItem>
	);
};

export default NavItem;
