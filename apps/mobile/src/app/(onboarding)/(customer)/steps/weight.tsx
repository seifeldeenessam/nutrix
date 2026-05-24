import BMIRange from '@/components/onboarding/bmi-range';
import { Ruler } from '@/components/onboarding/ruler';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';

export default function WeightStep() {
	const { data, setData } = useCustomerOnboarding();

	const heightM = (data.height ?? 170) / 100;
	const bmi = parseFloat((data.weight / (heightM * heightM)).toFixed(1));

	return (
		<>
			<Ruler value={data.weight} onChange={(weight) => setData({ weight, bmi })} min={35} max={180} step={0.5} unit="kg" caption="KILOGRAMS" />
			<BMIRange value={bmi} />
		</>
	);
}
