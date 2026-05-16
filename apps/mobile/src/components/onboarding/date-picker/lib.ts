import { colors } from '@/lib/tokens';
import { StyleSheet } from 'react-native';

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const ROW_HEIGHT = 44;
export const VISIBLE_ROWS = 5;
export const VISIBLE_HEIGHT = ROW_HEIGHT * VISIBLE_ROWS;

export const styles = StyleSheet.create({
	wheelsWrapper: { flexDirection: 'row', height: VISIBLE_HEIGHT, overflow: 'hidden' },
	wheelContainer: { height: VISIBLE_HEIGHT, overflow: 'hidden', position: 'relative' },
	highlightBand: {
		position: 'absolute',
		top: VISIBLE_HEIGHT / 2 - ROW_HEIGHT / 2,
		left: 0,
		right: 0,
		height: ROW_HEIGHT,
		backgroundColor: '#FEE54020',
		borderTopWidth: 1,
		borderBottomWidth: 1,
		borderColor: colors.accent,
		zIndex: 1
	},
	row: { height: ROW_HEIGHT, justifyContent: 'center', alignItems: 'center' },
	rowText: { fontFamily: 'BebasNeue', textAlign: 'center' },
	rowTextSelected: { color: colors.black, fontSize: 34 },
	rowTextOther: { color: colors.grayLight, fontSize: 28 }
});
