import ActivityPicker from '@/components/onboarding/activity-picker';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';

export default function ActivityStep() {
	const { data, setData } = useCustomerOnboarding();

	return <ActivityPicker value={data.activityLevel} onSelect={(activityLevel) => setData({ activityLevel })} />;
}
