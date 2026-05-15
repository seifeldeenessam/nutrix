import { colors } from '@/lib/tokens';
import React, { useRef, useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { Text } from './text';

type FieldState = 'default' | 'success' | 'error' | 'warning' | 'info' | 'disabled';
type FieldVariant = 'filled' | 'outlined';

interface PasscodeFieldProps {
	state?: FieldState;
	variant?: FieldVariant;
	label?: string;
	length?: number;
	value?: string;
	topCaption?: string | React.ReactNode;
	bottomCaption?: string | React.ReactNode;
	errorMessage?: string | null;
	onChange?: (value: string) => void;
	onComplete?: (value: string) => void;
}

const stateBorderColors: Record<FieldState, string> = {
	default: colors.grayLight,
	success: colors.success,
	error: colors.error,
	warning: colors.warning,
	info: colors.info,
	disabled: colors.grayLight
};

function Caption({ value }: { value: string | React.ReactNode }) {
	if (typeof value === 'string')
		return (
			<Text variant="caption" color="muted">
				{value}
			</Text>
		);
	return <>{value}</>;
}

export function PasscodeField({ state = 'default', variant = 'filled', label, length = 6, value, topCaption, bottomCaption, errorMessage, onChange, onComplete }: PasscodeFieldProps) {
	const [digits, setDigits] = useState('');
	const inputRef = useRef<TextInput>(null);
	const isDisabled = state === 'disabled';
	const borderColor = stateBorderColors[state];
	const bgColor = variant === 'filled' ? colors.surface : colors.white;
	const displayDigits = value ?? digits;

	const handleChange = (text: string) => {
		const cleaned = text.replace(/\D/g, '').slice(0, length);
		if (value === undefined) setDigits(cleaned);
		onChange?.(cleaned);
		if (cleaned.length === length) onComplete?.(cleaned);
	};

	return (
		<View style={styles.container}>
			{(label || topCaption) && (
				<View style={styles.row}>
					{label ?
						<Text variant="caption" weight="semibold">
							{label}
						</Text>
					:	<View />}
					{topCaption ?
						<Caption value={topCaption} />
					:	null}
				</View>
			)}

			<TouchableOpacity style={styles.slotsRow} onPress={() => inputRef.current?.focus()} activeOpacity={1} disabled={isDisabled}>
				{Array.from({ length }, (_, i) => {
					const isActive = displayDigits.length === i;
					const digit = displayDigits[i] ?? '';
					return (
						<View
							key={i}
							style={[
								styles.slot,
								{
									backgroundColor: bgColor,
									borderColor: isActive ? colors.accent : borderColor,
									borderWidth: isActive ? 2 : 1.5
								}
							]}
						>
							<Text variant="heading" weight="bold" style={{ color: colors.text }}>
								{digit}
							</Text>
						</View>
					);
				})}
			</TouchableOpacity>

			<TextInput ref={inputRef} style={styles.hidden} value={displayDigits} onChangeText={handleChange} keyboardType="number-pad" maxLength={length} editable={!isDisabled} caretHidden />

			{(state === 'error' && errorMessage) || bottomCaption ?
				<View style={styles.row}>
					{state === 'error' && errorMessage ?
						<Text variant="caption" color="error">
							{errorMessage}
						</Text>
					:	<View />}
					{bottomCaption ?
						<Caption value={bottomCaption} />
					:	null}
				</View>
			:	null}
		</View>
	);
}

const styles = StyleSheet.create({
	container: { gap: 6 },
	row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
	slotsRow: { flexDirection: 'row', gap: 8 },
	slot: {
		flex: 1,
		aspectRatio: 1,
		borderRadius: 12,
		alignItems: 'center',
		justifyContent: 'center',
		maxWidth: 56
	},
	hidden: {
		position: 'absolute',
		opacity: 0,
		width: 1,
		height: 1
	}
});
