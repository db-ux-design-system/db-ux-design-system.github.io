<script setup lang="ts">
import { DBButton, DBHeadingH1, DBInput, DBLink, DBStack } from '@db-ux/v-core-components';
import './login-split.css';

const emit = defineEmits<{ createAccount: [] }>();
</script>

<template>
	<main class="login-split">
		<!-- Decorative image, so the alt text stays empty -->
		<img class="login-split-visual" src="/assets/templates/login-visual.jpg" alt="" />
		<div class="login-split-content">
			<form class="login-split-form" method="post" action="/login">
				<DBStack gap="medium">
					<DBHeadingH1 visual-size="h5">Login</DBHeadingH1>
					<DBStack gap="small">
						<DBInput
							id="login-split-email"
							type="email"
							name="email"
							label="Email"
							placeholder="Enter email address"
							autocomplete="email"
							invalid-message="Enter your email address."
							required
						/>
						<DBInput
							id="login-split-password"
							type="password"
							name="password"
							label="Password"
							placeholder="Enter password"
							autocomplete="current-password"
							invalid-message="Enter your password."
							required
						/>
						<DBLink href="/forgot-password" :show-icon="false">Forgot password?</DBLink>
					</DBStack>
					<DBStack direction="row" gap="small" justify-content="end">
						<DBButton type="button" variant="ghost" @click="emit('createAccount')">
							Create account
						</DBButton>
						<DBButton type="submit" variant="brand">Log in</DBButton>
					</DBStack>
				</DBStack>
			</form>
		</div>
	</main>
</template>
