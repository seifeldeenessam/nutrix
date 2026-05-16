import DatePicker from '@/components/onboarding/date-picker';
import Layout from '@/components/onboarding/layout';
import { Button } from '@/components/ui/button';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function BirthdateScreen() {
	const { data, setData } = useCustomerOnboarding();

	const handleSubmit = () => {
		router.push('./height');
	};

	return (
		<Layout step={2} total={6} kicker="STEP 02 · AGE" hero={"WHEN'S YOUR\nBIRTHDAY?"} sub="Your age helps us set safe calorie ranges." onSubmit={handleSubmit} disabled={false}>
			<DatePicker value={data.birthdate} onChange={(date) => setData({ ...data, birthdate: date })} />
			{data.birthdate && (
				<View style={styles.age}>
					<Button size="sm" label={`${new Date().getFullYear() - data.birthdate.getFullYear()} YEARS OLD`} />
				</View>
			)}
		</Layout>
	);
}

const styles = StyleSheet.create({
	age: { alignSelf: 'center', marginTop: 32 }
});
