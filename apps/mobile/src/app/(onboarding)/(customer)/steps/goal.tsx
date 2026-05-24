import GoalPicker from '@/components/onboarding/goal-picker';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';

export default function GoalStep() {
	const { data, setData } = useCustomerOnboarding();

	return <GoalPicker value={data.goal} onSelect={(goal) => setData({ goal })} />;
}
