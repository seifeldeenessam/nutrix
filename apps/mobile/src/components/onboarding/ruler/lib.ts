import { colors } from '@/lib/tokens';
import { StyleSheet } from 'react-native';

export const TICK_SPACING = 12;
export const RULER_HEIGHT = 80;

export const styles = StyleSheet.create({
	wrapper: { alignItems: 'center', gap: 16 },
	valueContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'baseline', gap: 4 },
	valueText: { fontFamily: 'BebasNeue', fontSize: 72 },
	valueUnit: { fontFamily: 'BebasNeue', fontSize: 20 },
	scrollContainer: { height: RULER_HEIGHT, position: 'relative' },
	scroll: { flex: 1 },
	tape: { flexDirection: 'row', alignItems: 'flex-end', gap: TICK_SPACING - 1 },
	tick: { width: 1.5, backgroundColor: colors.grayLight, borderRadius: 1 },
	pointer: {
		position: 'absolute',
		top: 0,
		bottom: 0,
		left: '50%',
		width: 2,
		backgroundColor: colors.accent,
		zIndex: 10,
		shadowColor: colors.black,
		shadowOffset: { width: 0, height: 0 },
		shadowOpacity: 1,
		shadowRadius: 1
	}
});

export function stepsCount(min: number, max: number, step: number) {
	return Math.round((max - min) / step);
}

export function tickHeight(index: number, step: number): number {
	const stepsPerMinor = Math.round(1 / step);
	const stepsPerMajor = stepsPerMinor * 10;
	const stepsPerHalf = stepsPerMinor * 5;
	if (index % stepsPerMajor === 0) return 42;
	if (index % stepsPerHalf === 0) return 26;
	return 16;
}
