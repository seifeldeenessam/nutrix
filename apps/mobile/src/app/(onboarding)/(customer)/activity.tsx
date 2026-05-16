import ActivityPicker from '@/components/onboarding/activity-picker';
import Layout from '@/components/onboarding/layout';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';
import { CustomerActivityLevelEnum } from '@repo/database/repositories/customer';
import { router } from 'expo-router';
import React from 'react';

export default function ActivityScreen() {
	const { data, setData } = useCustomerOnboarding();

	const [selectedLevel, setSelectedLevel] = React.useState<CustomerActivityLevelEnum>(data.activityLevel);

	function handleSubmit() {
		if (!selectedLevel) return;
		setData({ activityLevel: selectedLevel });
		router.push('./location');
	}

	return (
		<Layout step={5} total={6} kicker="STEP 05 · ACTIVITY" hero={'HOW ACTIVE\nARE YOU?'} sub="This calibrates your daily calorie burn." disabled={!selectedLevel} onSubmit={handleSubmit}>
			<ActivityPicker value={selectedLevel ?? ''} onSelect={setSelectedLevel} />
		</Layout>
	);
}
