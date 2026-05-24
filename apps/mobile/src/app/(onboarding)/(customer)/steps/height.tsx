import { Ruler } from '@/components/onboarding/ruler';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';

export default function HeightStep() {
	const { data, setData } = useCustomerOnboarding();

	return <Ruler value={data.height} onChange={(height) => setData({ height })} min={120} max={220} step={1} unit="cm" caption="CENTIMETERS" />;
}
