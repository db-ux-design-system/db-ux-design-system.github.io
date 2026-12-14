import { Component, output, ViewEncapsulation } from '@angular/core';
import { DBButton, DBHeadingH1, DBInput, DBLink, DBStack } from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-login-split',
	standalone: true,
	imports: [DBButton, DBHeadingH1, DBInput, DBLink, DBStack],
	styleUrl: './login-split.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<main class="login-split">
			<!-- Decorative image, so the alt text stays empty -->
			<img class="login-split-visual" src="/assets/templates/login-visual.jpg" alt="" />
			<div class="login-split-content">
				<form class="login-split-form" method="post" action="/login">
					<db-stack gap="medium">
						<db-heading-h-1 visualSize="h5">Login</db-heading-h-1>
						<db-stack gap="small">
							<db-input
								id="login-split-email"
								type="email"
								name="email"
								label="Email"
								placeholder="Enter email address"
								autocomplete="email"
								invalidMessage="Enter your email address."
								[required]="true"
							></db-input>
							<db-input
								id="login-split-password"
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
						<db-stack direction="row" gap="small" justifyContent="end">
							<db-button type="button" variant="ghost" (click)="createAccount.emit()">
								Create account
							</db-button>
							<db-button type="submit" variant="brand">Log in</db-button>
						</db-stack>
					</db-stack>
				</form>
			</div>
		</main>
	`,
})
export class LoginSplitComponent {
	readonly createAccount = output<void>();
}
