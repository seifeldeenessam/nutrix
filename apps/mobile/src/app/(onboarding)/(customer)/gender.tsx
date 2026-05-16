import Layout from '@/components/onboarding/layout';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';
import { colors } from '@/lib/tokens';
import { CustomerGenderEnum } from '@repo/database/repositories/customer';
import { router } from 'expo-router';
import { LucideIcon, MarsIcon, VenusIcon } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const GENDERS: { value: CustomerGenderEnum; glyph: LucideIcon; label: string }[] = [
	{ value: 'MALE', glyph: MarsIcon, label: 'MALE' },
	{ value: 'FEMALE', glyph: VenusIcon, label: 'FEMALE' }
];

export default function GenderScreen() {
	const { data, setData } = useCustomerOnboarding();

	const [selected, setSelected] = React.useState<CustomerGenderEnum | null>(data.gender);

	function handleSelect(value: CustomerGenderEnum) {
		setSelected(value);
		setData({ gender: value });
	}

	function handleSubmit() {
		router.push('./birthdate');
	}

	return (
		<Layout
			step={1}
			total={6}
			kicker="STEP 01 · IDENTITY"
			hero="TELL US\nWHO YOU ARE"
			sub="We use this to calibrate calorie targets and macros."
			disabled={!selected}
			onSubmit={handleSubmit}
			hideBack
		>
			<View style={styles.row}>
				{GENDERS.map((gender) => {
					const isSelected = selected === gender.value;
					return (
						<Pressable key={gender.value} style={[styles.card, isSelected ? styles.cardSelected : styles.cardDefault]} onPress={() => handleSelect(gender.value)}>
							<gender.glyph size={80} color={isSelected ? colors.accent : colors.grayLight} />
							<Text style={[styles.label, isSelected ? styles.labelSelected : styles.labelDefault]}>{gender.label}</Text>
						</Pressable>
					);
				})}
			</View>
		</Layout>
	);
}

const styles = StyleSheet.create({
	row: { flexDirection: 'row', gap: 12 },
	card: { flex: 1, height: 220, borderRadius: 12, alignItems: 'center', justifyContent: 'center', gap: 8 },
	cardDefault: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.grayLight },
	cardSelected: { backgroundColor: colors.surfaceDark, borderWidth: 0 },
	label: { fontFamily: 'BebasNeue', fontSize: 20 },
	labelSelected: { color: colors.white },
	labelDefault: { color: colors.textSecondary }
});
