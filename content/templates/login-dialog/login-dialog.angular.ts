import { Component, input, output, signal, type OnInit, ViewEncapsulation } from '@angular/core';
import {
	DBButton,
	DBDialog,
	DBDialogFooter,
	DBDialogHeader,
	DBInput,
	DBLink,
	DBStack,
} from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-login-dialog',
	standalone: true,
	imports: [DBButton, DBDialog, DBDialogFooter, DBDialogHeader, DBInput, DBLink, DBStack],
	styleUrl: './login-dialog.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<main class="login-dialog-page">
			<db-button type="button" variant="brand" (click)="open.set(true)">Log in</db-button>
			<db-dialog id="login-dialog" [open]="open()" (close)="open.set(false)" containerSize="small">
				<db-dialog-header header id="login-dialog-header" text="Login"></db-dialog-header>
				<form id="login-dialog-form" method="post" action="/login">
					<db-stack gap="small">
						<db-input
							id="login-dialog-email"
							type="email"
							name="email"
							label="Email"
							placeholder="Enter email address"
							autocomplete="email"
							invalidMessage="Enter your email address."
							[required]="true"
						></db-input>
						<db-input
							id="login-dialog-password"
							type="password"
							name="password"
							label="Password"
							placeholder="Enter password"
							autocomplete="current-password"
							invalidMessage="Enter your password."
							[required]="true"
						></db-input>
						<db-link href="/forgot-password" [showIcon]="false">Forgot password?</db-link>
					</db-stack>
				</form>
				<db-dialog-footer footer>
					<db-stack direction="row" gap="small" justifyContent="end">
						<db-button type="button" variant="ghost" (click)="createAccount.emit()">
							Create account
						</db-button>
						<!-- The button sits outside the form, so "form" connects it -->
						<db-button type="submit" form="login-dialog-form" variant="brand"> Log in </db-button>
					</db-stack>
				</db-dialog-footer>
			</db-dialog>
		</main>
	`,
})
export class LoginDialogComponent implements OnInit {
	/** Opens the dialog on the first render. */
	readonly defaultOpen = input(false);
	readonly createAccount = output<void>();

	protected readonly open = signal(false);

	ngOnInit() {
		this.open.set(this.defaultOpen());
	}
}
