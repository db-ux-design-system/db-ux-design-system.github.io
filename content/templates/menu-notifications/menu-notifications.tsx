import { useState, type KeyboardEvent } from 'react';
import {
	DBButton,
	DBHeadingH2,
	DBNotification,
	DBPopover,
	DBStack,
	DBTooltip,
} from '@db-ux/react-core-components';

type NotificationItem = {
	id: string;
	semantic: 'critical' | 'warning' | 'neutral';
	icon: 'exclamation_mark_circle' | 'exclamation_mark_triangle' | 'information_circle';
	headline: string;
	text: string;
	action?: string;
};

type MenuNotificationsProps = {
	/** Opens the panel on the first render. */
	defaultOpen?: boolean;
	onMarkAllAsRead?: () => void;
	onAction?: (id: string) => void;
};

const initialNotifications: NotificationItem[] = [
	{
		id: 'access',
		semantic: 'critical',
		icon: 'exclamation_mark_circle',
		headline: 'Access denied',
		text: 'You do not have permission to open “Project plan”.',
	},
	{
		id: 'invitation',
		semantic: 'warning',
		icon: 'exclamation_mark_triangle',
		headline: 'Invitation pending',
		text: 'Sam Taylor has not accepted your invitation yet.',
		action: 'Resend invitation',
	},
	{
		id: 'comment',
		semantic: 'neutral',
		icon: 'information_circle',
		headline: 'New comment',
		text: 'Jordan Lee commented on “Annual report.pdf”.',
	},
];

export default function MenuNotifications({
	defaultOpen = false,
	onMarkAllAsRead,
	onAction,
}: MenuNotificationsProps) {
	const [open, setOpen] = useState(defaultOpen);
	const [notifications, setNotifications] = useState(initialNotifications);

	const dismiss = (id: string) => {
		setNotifications(notifications.filter((item) => item.id !== id));
	};

	// Escape closes the panel and moves the focus back to the trigger
	const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		if (event.key === 'Escape' && open) {
			setOpen(false);
			event.currentTarget.querySelector('button')?.focus();
		}
	};

	return (
		// `open` switches the Popover from hover/focus to click
		<DBPopover
			open={open}
			placement="bottom-end"
			spacing="small"
			width="fixed"
			onKeyDown={handleKeyDown}
			trigger={
				<DBButton
					type="button"
					variant="ghost"
					icon="speech_bubble"
					noText
					onClick={() => setOpen(!open)}
				>
					Notifications
					<DBTooltip variant="label" placement="top">
						Notifications
					</DBTooltip>
				</DBButton>
			}
		>
			<DBStack gap="small">
				<DBStack direction="row" gap="small" alignment="center" justifyContent="space-between">
					<DBHeadingH2 visualSize="h6">Notifications</DBHeadingH2>
					<DBButton type="button" variant="ghost" size="small" onClick={onMarkAllAsRead}>
						Mark all as read
					</DBButton>
				</DBStack>
				{notifications.map((item) => (
					// ariaLive="off": the items are already there when the panel opens
					<DBNotification
						key={item.id}
						variant="standalone"
						semantic={item.semantic}
						icon={item.icon}
						headline={item.headline}
						ariaLive="off"
						closeable
						closeButtonText={`Dismiss: ${item.headline}`}
						onClose={() => dismiss(item.id)}
					>
						<DBStack gap="small">
							{item.text}
							{item.action && (
								<DBButton
									type="button"
									variant="filled"
									width="full"
									onClick={() => onAction?.(item.id)}
								>
									{item.action}
								</DBButton>
							)}
						</DBStack>
					</DBNotification>
				))}
			</DBStack>
		</DBPopover>
	);
}
