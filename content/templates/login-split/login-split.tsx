import { DBButton, DBHeadingH1, DBInput, DBLink, DBStack } from '@db-ux/react-core-components';
import './login-split.css';

type LoginSplitProps = {
	onCreateAccount?: () => void;
};

export default function LoginSplit({ onCreateAccount }: LoginSplitProps) {
	return (
		<main className="login-split">
			{/* Decorative image, so the alt text stays empty */}
			<img className="login-split-visual" src="/assets/templates/login-visual.jpg" alt="" />
			<div className="login-split-content">
				<form className="login-split-form" method="post" action="/login">
					<DBStack gap="medium">
						<DBHeadingH1 visualSize="h5">Login</DBHeadingH1>
						<DBStack gap="small">
							<DBInput
								id="login-split-email"
								type="email"
								name="email"
								label="Email"
								placeholder="Enter email address"
								autoComplete="email"
								invalidMessage="Enter your email address."
								required
							/>
							<DBInput
								id="login-split-password"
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
						<DBStack direction="row" gap="small" justifyContent="end">
							<DBButton type="button" variant="ghost" onClick={onCreateAccount}>
								Create account
							</DBButton>
							<DBButton type="submit" variant="brand">
								Log in
							</DBButton>
						</DBStack>
					</DBStack>
				</form>
			</div>
		</main>
	);
}
