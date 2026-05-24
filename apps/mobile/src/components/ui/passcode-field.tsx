import { colors } from '@/lib/tokens';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Text } from './text';

interface PasscodeFieldProps {
	length?: number;
	value?: string;
	helperText?: string;
	error?: string;
	onChange?: (value: string) => void;
	onComplete?: (value: string) => void;
}

export function PasscodeField({ length = 6, value, helperText, error, onChange, onComplete }: PasscodeFieldProps) {
	const [digits, setDigits] = useState('');
	const [focused, setFocused] = useState(false);
	const inputRef = useRef<TextInput>(null);
	const display = value ?? digits;

	const handleChange = (text: string) => {
		const cleaned = text.replace(/\D/g, '').slice(0, length);
		if (value === undefined) setDigits(cleaned);
		onChange?.(cleaned);
		if (cleaned.length === length) onComplete?.(cleaned);
	};

	return (
		<View style={styles.container}>
			<Pressable onPress={() => inputRef.current?.focus()} style={styles.row}>
				{Array.from({ length }, (_, i) => {
					const isCurrent = focused && display.length === i;
					const digit = display[i] ?? '';
					const showActiveBorder = isCurrent || (focused && display.length === length && i === length - 1);
					const showGroupGap = i === 3;

					return (
						<View key={i} style={[styles.cell, showGroupGap && styles.groupGap, showActiveBorder ? styles.cellActive : styles.cellResting]}>
							<Text style={styles.digit}>{digit}</Text>
						</View>
					);
				})}
			</Pressable>

			<TextInput
				ref={inputRef}
				style={styles.hidden}
				value={display}
				onChangeText={handleChange}
				onFocus={() => setFocused(true)}
				onBlur={() => setFocused(false)}
				keyboardType="number-pad"
				maxLength={length}
				caretHidden
				autoFocus
			/>

			{(error || helperText) && (
				<Text variant="caption" color={error ? 'error' : 'muted'}>
					{error ?? helperText}
				</Text>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: { gap: 8, width: '100%' },
	row: { flexDirection: 'row', gap: 8 },
	cell: {
		flex: 1,
		height: 64,
		borderRadius: 10,
		backgroundColor: colors.surface,
		alignItems: 'center',
		justifyContent: 'center'
	},
	cellResting: {
		borderWidth: 1.5,
		borderColor: colors.grayLight
	},
	cellActive: {
		borderWidth: 1.5,
		borderColor: colors.text
	},
	groupGap: {
		marginLeft: 8
	},
	digit: {
		fontSize: 22,
		fontWeight: '700',
		color: colors.text
	},
	hidden: {
		position: 'absolute',
		opacity: 0,
		width: 1,
		height: 1
	}
});
