import { colors } from '@/lib/tokens';
import { StyleSheet } from 'react-native';

export const BMI_MIN = 15;
export const BMI_MAX = 40;
export const BMI_RANGE = BMI_MAX - BMI_MIN;
export const BMI_SEGMENTS = [
	{ label: 'Underweight', color: '#79B6FF', start: 15, end: 18.5 },
	{ label: 'Healthy', color: '#9BE89B', start: 18.5, end: 25 },
	{ label: 'Overweight', color: '#FEE540', start: 25, end: 30 },
	{ label: 'Obese', color: '#FF8585', start: 30, end: 40 }
];

export const styles = StyleSheet.create({
	displayContainer: { alignItems: 'center', justifyContent: 'center', gap: 4 },
	valueText: { fontFamily: 'BebasNeue', fontSize: 72, color: colors.black, lineHeight: 72 },
	unitText: { fontFamily: 'BebasNeue', fontSize: 20, color: colors.textSecondary },
	bmiContainer: { backgroundColor: colors.text, padding: 16, gap: 8, borderRadius: 8, marginTop: 32 },
	bmiLabelRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
	bmiValue: { fontFamily: 'BebasNeue' },
	bmiCategory: { fontFamily: 'BebasNeue' },
	barWrapper: { position: 'relative', paddingTop: 12 },
	indicator: {
		position: 'absolute',
		top: 0,
		width: 0,
		height: 0,
		borderLeftWidth: 5,
		borderRightWidth: 5,
		borderTopWidth: 8,
		borderLeftColor: 'transparent',
		borderRightColor: 'transparent',
		borderTopColor: colors.white
	},
	barRow: { flexDirection: 'row', height: 8 },
	barSegment: { height: 8 },
	barSegmentFirst: { borderTopLeftRadius: 4, borderBottomLeftRadius: 4 },
	barSegmentLast: { borderTopRightRadius: 4, borderBottomRightRadius: 4 }
});

export function getBmiCategory(bmi: number) {
	if (bmi < 18.5) return BMI_SEGMENTS[0];
	if (bmi < 25) return BMI_SEGMENTS[1];
	if (bmi < 30) return BMI_SEGMENTS[2];
	return BMI_SEGMENTS[3];
}
