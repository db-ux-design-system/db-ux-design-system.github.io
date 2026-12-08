<script setup lang="ts">
import { ref } from 'vue';
import {
	DBButton,
	DBHeadingH2,
	DBNotification,
	DBPopover,
	DBStack,
	DBTooltip,
} from '@db-ux/v-core-components';

type NotificationItem = {
	id: string;
	semantic: 'critical' | 'warning' | 'neutral';
	icon: 'exclamation_mark_circle' | 'exclamation_mark_triangle' | 'information_circle';
	headline: string;
	text: string;
	action?: string;
};

const props = withDefaults(
	defineProps<{
		/** Opens the panel on the first render. */
		defaultOpen?: boolean;
	}>(),
	{ defaultOpen: false },
);
const emit = defineEmits<{ markAllAsRead: []; action: [id: string] }>();

const open = ref(props.defaultOpen);
const notifications = ref<NotificationItem[]>([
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

function dismiss(id: string) {
	notifications.value = notifications.value.filter((item) => item.id !== id);
}

// Escape closes the panel and moves the focus back to the trigger
function handleKeyDown(event: KeyboardEvent) {
	if (event.key === 'Escape' && open.value) {
		open.value = false;
		(event.currentTarget as HTMLElement).querySelector('button')?.focus();
	}
}
</script>

<template>
	<!-- :open switches the Popover from hover/focus to click -->
	<DBPopover
		:open="open"
		placement="bottom-end"
		spacing="small"
		width="fixed"
		@keydown="handleKeyDown"
	>
		<template #trigger>
			<DBButton
				type="button"
				variant="ghost"
				icon="speech_bubble"
				:no-text="true"
				@click="open = !open"
			>
				Notifications
				<DBTooltip variant="label" placement="top">Notifications</DBTooltip>
			</DBButton>
		</template>
		<DBStack gap="small">
			<DBStack direction="row" gap="small" alignment="center" justify-content="space-between">
				<DBHeadingH2 visual-size="h6">Notifications</DBHeadingH2>
				<DBButton type="button" variant="ghost" size="small" @click="emit('markAllAsRead')">
					Mark all as read
				</DBButton>
			</DBStack>
			<!-- aria-live="off": the items are already there when the panel opens -->
			<DBNotification
				v-for="item in notifications"
				:key="item.id"
				variant="standalone"
				:semantic="item.semantic"
				:icon="item.icon"
				:headline="item.headline"
				aria-live="off"
				:closeable="true"
				:close-button-text="`Dismiss: ${item.headline}`"
				@close="dismiss(item.id)"
			>
				<DBStack gap="small">
					{{ item.text }}
					<DBButton
						v-if="item.action"
						type="button"
						variant="filled"
						width="full"
						@click="emit('action', item.id)"
					>
						{{ item.action }}
					</DBButton>
				</DBStack>
			</DBNotification>
		</DBStack>
	</DBPopover>
</template>
