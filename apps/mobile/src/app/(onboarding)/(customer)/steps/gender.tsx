import { Row } from '@/components/ui/layout';
import { Text } from '@/components/ui/text';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';
import { colors } from '@/lib/tokens';
import { CustomerGenderEnum } from '@repo/database/repositories/customer';
import { LucideIcon, MarsIcon, VenusIcon } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';

const GENDERS: { value: CustomerGenderEnum; glyph: LucideIcon; label: string }[] = [
	{ value: 'MALE', glyph: MarsIcon, label: 'Male' },
	{ value: 'FEMALE', glyph: VenusIcon, label: 'Female' }
];

export default function GenderStep() {
	const { data, setData } = useCustomerOnboarding();

	return (
		<Row gap={12}>
			{GENDERS.map((gender) => {
				const isSelected = gender.value === data.gender;

				return (
					<Pressable key={gender.value} style={[styles.card, isSelected ? styles.cardSelected : styles.cardDefault]} onPress={() => setData({ gender: gender.value })}>
						<gender.glyph size={80} color={isSelected ? colors.background : colors.grayLight} />
						<Text variant="body-sm" weight="bold" style={[styles.label, isSelected ? styles.labelSelected : styles.labelDefault]}>
							{gender.label}
						</Text>
					</Pressable>
				);
			})}
		</Row>
	);
}

const styles = StyleSheet.create({
	card: { flex: 1, height: 220, borderRadius: 12, alignItems: 'center', justifyContent: 'center', gap: 8 },
	cardDefault: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.grayLight },
	cardSelected: { backgroundColor: colors.surfaceDark, borderWidth: 0 },
	label: { fontSize: 20 },
	labelSelected: { color: colors.white },
	labelDefault: { color: colors.textSecondary }
});
