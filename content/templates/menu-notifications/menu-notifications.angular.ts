import { Component, input, output, signal, type OnInit } from '@angular/core';
import {
	DBButton,
	DBHeadingH2,
	DBNotification,
	DBPopover,
	DBStack,
	DBTooltip,
} from '@db-ux/ngx-core-components';

type NotificationItem = {
	id: string;
	semantic: 'critical' | 'warning' | 'neutral';
	icon: 'exclamation_mark_circle' | 'exclamation_mark_triangle' | 'information_circle';
	headline: string;
	text: string;
	action?: string;
};

@Component({
	selector: 'app-menu-notifications',
	standalone: true,
	imports: [DBButton, DBHeadingH2, DBNotification, DBPopover, DBStack, DBTooltip],
	template: `
		<!-- [open] switches the Popover from hover/focus to click -->
		<db-popover
			[open]="open()"
			placement="bottom-end"
			spacing="small"
			width="fixed"
			(keydown)="handleKeyDown($event)"
		>
			<db-button
				trigger
				type="button"
				variant="ghost"
				icon="speech_bubble"
				[noText]="true"
				(click)="open.set(!open())"
			>
				Notifications
				<db-tooltip variant="label" placement="top">Notifications</db-tooltip>
			</db-button>
			<db-stack gap="small">
				<db-stack direction="row" gap="small" alignment="center" justifyContent="space-between">
					<db-heading-h-2 visualSize="h6">Notifications</db-heading-h-2>
					<db-button type="button" variant="ghost" size="small" (click)="markAllAsRead.emit()">
						Mark all as read
					</db-button>
				</db-stack>
				@for (item of notifications(); track item.id) {
					<!-- ariaLive="off": the items are already there when the panel opens -->
					<db-notification
						variant="standalone"
						[semantic]="item.semantic"
						[icon]="item.icon"
						[headline]="item.headline"
						ariaLive="off"
						[closeable]="true"
						[closeButtonText]="'Dismiss: ' + item.headline"
						(close)="dismiss(item.id)"
					>
						<db-stack gap="small">
							{{ item.text }}
							@if (item.action) {
								<db-button
									type="button"
									variant="filled"
									width="full"
									(click)="action.emit(item.id)"
								>
									{{ item.action }}
								</db-button>
							}
						</db-stack>
					</db-notification>
				}
			</db-stack>
		</db-popover>
	`,
})
export class MenuNotificationsComponent implements OnInit {
	/** Opens the panel on the first render. */
	readonly defaultOpen = input(false);
	readonly markAllAsRead = output<void>();
	readonly action = output<string>();

	protected readonly open = signal(false);
	protected readonly notifications = signal<NotificationItem[]>([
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
	]);

	ngOnInit() {
		this.open.set(this.defaultOpen());
	}

	protected dismiss(id: string) {
		this.notifications.update((items) => items.filter((item) => item.id !== id));
	}

	// Escape closes the panel and moves the focus back to the trigger
	protected handleKeyDown(event: KeyboardEvent) {
		if (event.key === 'Escape' && this.open()) {
			this.open.set(false);
			(event.currentTarget as HTMLElement).querySelector('button')?.focus();
		}
	}
}
