import {
	Component,
	input,
	output,
	type OutputEmitterRef,
	signal,
	ViewEncapsulation,
	type OnInit,
} from '@angular/core';
import { DBButton, DBDivider, DBPopover } from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-menu-user',
	standalone: true,
	imports: [DBButton, DBDivider, DBPopover],
	styleUrl: './menu-user.css',
	// The styles reach the buttons inside db-button
	encapsulation: ViewEncapsulation.None,
	template: `
		<!-- [open] switches the Popover from hover/focus to click -->
		<db-popover
			[open]="open()"
			placement="bottom-end"
			spacing="small"
			(keydown)="handleKeyDown($event)"
		>
			<db-button trigger type="button" variant="ghost" icon="person" (click)="open.set(!open())">
				{{ userName() }}
			</db-button>
			<ul class="menu-user-list">
				<li>
					<db-button
						type="button"
						variant="ghost"
						width="full"
						icon="face_smiling"
						(click)="run(setStatus)"
					>
						Set status
					</db-button>
				</li>
				<li>
					<db-button
						type="button"
						variant="ghost"
						width="full"
						icon="gear_wheel"
						(click)="run(settings)"
					>
						Settings
					</db-button>
				</li>
				<li role="presentation">
					<db-divider></db-divider>
				</li>
				<li>
					<!-- data-color marks the action that ends the session -->
					<db-button
						type="button"
						variant="filled"
						width="full"
						icon="log_out"
						data-color="critical"
						(click)="run(signOut)"
					>
						Sign out
					</db-button>
				</li>
			</ul>
		</db-popover>
	`,
})
export class MenuUserComponent implements OnInit {
	readonly userName = input('Alex Miller');
	/** Opens the menu on the first render. */
	readonly defaultOpen = input(false);
	readonly setStatus = output<void>();
	readonly settings = output<void>();
	readonly signOut = output<void>();

	protected readonly open = signal(false);

	ngOnInit() {
		this.open.set(this.defaultOpen());
	}

	// Closes the menu before the action runs
	protected run(action: OutputEmitterRef<void>) {
		this.open.set(false);
		action.emit();
	}

	// Escape closes the menu and moves the focus back to the trigger
	protected handleKeyDown(event: KeyboardEvent) {
		if (event.key === 'Escape' && this.open()) {
			this.open.set(false);
			(event.currentTarget as HTMLElement).querySelector('button')?.focus();
		}
	}
}
