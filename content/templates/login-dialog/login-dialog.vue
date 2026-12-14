<script setup lang="ts">
import { ref } from 'vue';
import {
	DBButton,
	DBDialog,
	DBDialogFooter,
	DBDialogHeader,
	DBInput,
	DBLink,
	DBStack,
} from '@db-ux/v-core-components';
import './login-dialog.css';

const props = withDefaults(
	defineProps<{
		/** Opens the dialog on the first render. */
		defaultOpen?: boolean;
	}>(),
	{ defaultOpen: false },
);
const emit = defineEmits<{ createAccount: [] }>();

const open = ref(props.defaultOpen);
</script>

<template>
	<main class="login-dialog-page">
		<DBButton type="button" variant="brand" @click="open = true">Log in</DBButton>
		<DBDialog id="login-dialog" :open="open" container-size="small" @close="open = false">
			<template #header>
				<DBDialogHeader id="login-dialog-header" text="Login" />
			</template>
			<form id="login-dialog-form" method="post" action="/login">
				<DBStack gap="small">
					<DBInput
						id="login-dialog-email"
						type="email"
						name="email"
						label="Email"
						placeholder="Enter email address"
						autocomplete="email"
						invalid-message="Enter your email address."
						required
					/>
					<DBInput
						id="login-dialog-password"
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
			</form>
			<template #footer>
				<DBDialogFooter>
					<DBStack direction="row" gap="small" justify-content="end">
						<DBButton type="button" variant="ghost" @click="emit('createAccount')">
							Create account
						</DBButton>
						<!-- The button sits outside the form, so "form" connects it -->
						<DBButton type="submit" form="login-dialog-form" variant="brand">Log in</DBButton>
					</DBStack>
				</DBDialogFooter>
			</template>
		</DBDialog>
	</main>
</template>
