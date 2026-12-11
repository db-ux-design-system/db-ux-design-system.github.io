import { useState } from 'react';
import {
	DBButton,
	DBDialog,
	DBDialogFooter,
	DBDialogHeader,
	DBInput,
	DBLink,
	DBStack,
} from '@db-ux/react-core-components';
import './login-dialog.css';

type LoginDialogProps = {
	/** Opens the dialog on the first render. */
	defaultOpen?: boolean;
	onCreateAccount?: () => void;
};

export default function LoginDialog({ defaultOpen = false, onCreateAccount }: LoginDialogProps) {
	const [open, setOpen] = useState(defaultOpen);

	return (
		<main className="login-dialog-page">
			<DBButton type="button" variant="brand" onClick={() => setOpen(true)}>
				Log in
			</DBButton>
			<DBDialog
				id="login-dialog"
				open={open}
				onClose={() => setOpen(false)}
				containerSize="small"
				header={<DBDialogHeader id="login-dialog-header" text="Login" />}
				footer={
					<DBDialogFooter>
						<DBStack direction="row" gap="small" justifyContent="end">
							<DBButton type="button" variant="ghost" onClick={onCreateAccount}>
								Create account
							</DBButton>
							{/* The button sits outside the form, so `form` connects it */}
							<DBButton type="submit" form="login-dialog-form" variant="brand">
								Log in
							</DBButton>
						</DBStack>
					</DBDialogFooter>
				}
			>
				<form id="login-dialog-form" method="post" action="/login">
					<DBStack gap="small">
						<DBInput
							id="login-dialog-email"
							type="email"
							name="email"
							label="Email"
							placeholder="Enter email address"
							autoComplete="email"
							invalidMessage="Enter your email address."
							required
						/>
						<DBInput
							id="login-dialog-password"
							type="password"
							name="password"
							label="Password"
							placeholder="Enter password"
							autoComplete="current-password"
							invalidMessage="Enter your password."
							required
						/>
						<DBLink href="/forgot-password" showIcon={false}>
							Forgot password?
						</DBLink>
					</DBStack>
				</form>
			</DBDialog>
		</main>
	);
}
