<script setup lang="ts">
import { ref } from 'vue';
import { DBButton, DBCard, DBStack, DBTooltip } from '@db-ux/v-core-components';

type View = 'grid' | 'list';

/** view: view selected initially */
const props = withDefaults(defineProps<{ view?: View }>(), { view: 'grid' });
const emit = defineEmits<{ viewChange: [view: View] }>();

const views = [
	{ value: 'grid', icon: 'grid', label: 'Grid view' },
	{ value: 'list', icon: 'list', label: 'List view' },
] as const;

const selectedView = ref<View>(props.view);

const selectView = (nextView: View) => {
	selectedView.value = nextView;
	emit('viewChange', nextView);
};
</script>

<template>
	<DBCard spacing="none">
		<!-- The group names both buttons, aria-pressed marks the selected view -->
		<DBStack direction="row" gap="none" role="group" aria-label="View">
			<DBButton
				v-for="item in views"
				:key="item.value"
				type="button"
				:variant="selectedView === item.value ? 'filled' : 'ghost'"
				:icon="item.icon"
				:no-text="true"
				:aria-pressed="String(selectedView === item.value)"
				@click="selectView(item.value)"
			>
				{{ item.label }}
				<DBTooltip variant="label">{{ item.label }}</DBTooltip>
			</DBButton>
		</DBStack>
	</DBCard>
</template>
