import { colors } from '@/lib/tokens';
import { Pressable, StyleSheet, View } from 'react-native';

interface ToggleProps {
	checked: boolean;
	onChange: (checked: boolean) => void;
	disabled?: boolean;
}

const TRACK_W = 52;
const TRACK_H = 32;
const THUMB_SIZE = 26;
const THUMB_INSET = 3;
const THUMB_TRAVEL = TRACK_W - THUMB_SIZE - THUMB_INSET * 2;

export function Toggle({ checked, onChange, disabled = false }: ToggleProps) {
	return (
		<Pressable onPress={() => !disabled && onChange(!checked)} disabled={disabled}>
			<View style={[styles.track, { backgroundColor: checked ? colors.text : colors.grayLight, opacity: disabled ? 0.4 : 1 }]}>
				<View style={[styles.thumb, { transform: [{ translateX: checked ? THUMB_TRAVEL : 0 }] }]} />
			</View>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	track: {
		width: TRACK_W,
		height: TRACK_H,
		borderRadius: 999,
		justifyContent: 'center',
		paddingHorizontal: THUMB_INSET
	},
	thumb: {
		width: THUMB_SIZE,
		height: THUMB_SIZE,
		borderRadius: 999,
		backgroundColor: colors.white,
		shadowColor: '#0A0A0A',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.04,
		shadowRadius: 2,
		elevation: 1
	}
});
