import BMIRange from '@/components/onboarding/bmi-range';
import Layout from '@/components/onboarding/layout';
import { Ruler } from '@/components/onboarding/ruler';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';
import { router } from 'expo-router';
import React from 'react';

export default function WeightScreen() {
	const { data, setData } = useCustomerOnboarding();

	const [weight, setWeight] = React.useState<number>(data.weight);

	const heightM = (data.height ?? 170) / 100;
	const bmi = parseFloat((weight / (heightM * heightM)).toFixed(1));

	function handleSubmit() {
		setData({ weight, bmi });
		router.push('./activity');
	}

	return (
		<Layout step={4} total={6} kicker="STEP 04 · WEIGHT" hero={"WHAT'S YOUR\nWEIGHT?"} sub="We'll use this to track your progress." onSubmit={handleSubmit}>
			<Ruler value={weight} onChange={setWeight} min={35} max={180} step={0.5} unit="kg" caption={'KILOGRAMS'} />
			<BMIRange value={bmi} />
		</Layout>
	);
}
