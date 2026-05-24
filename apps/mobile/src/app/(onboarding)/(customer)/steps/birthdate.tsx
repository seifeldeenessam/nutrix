import DatePicker from '@/components/onboarding/date-picker';
import { Column } from '@/components/ui/layout';
import { Text } from '@/components/ui/text';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';

export default function BirthdateStep() {
	const { data, setData } = useCustomerOnboarding();

	return (
		<Column align="center" gap={32}>
			<DatePicker value={data.birthdate} onChange={(date) => setData({ birthdate: date })} />
			{data.birthdate && <Text variant="body-sm" weight="semibold">{`You are ${new Date().getFullYear() - data.birthdate.getFullYear()} years old`}</Text>}
		</Column>
	);
}
