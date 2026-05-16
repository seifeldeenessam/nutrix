import Layout from '@/components/onboarding/layout';
import { Ruler } from '@/components/onboarding/ruler';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';
import { router } from 'expo-router';
import React from 'react';

export default function HeightScreen() {
	const { data, setData } = useCustomerOnboarding();

	const [height, setHeight] = React.useState<number>(data.height);

	function handleSubmit() {
		setData({ height });
		router.push('./weight');
	}

	return (
		<Layout step={3} total={6} kicker="STEP 03 · HEIGHT" hero={'HOW TALL\nARE YOU?'} sub="Used to calculate your BMI and energy needs." onSubmit={handleSubmit}>
			<Ruler value={height} onChange={setHeight} min={120} max={220} step={1} unit="cm" caption={'CENTIMETERS'} />
		</Layout>
	);
}
