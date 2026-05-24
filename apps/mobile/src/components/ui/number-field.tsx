import { colors } from '@/lib/tokens';
import { Minus, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Text } from './text';

interface NumberFieldProps {
	label?: string;
	helperText?: string;
	min?: number;
	max?: number;
	step?: number;
	value?: number;
	disabled?: boolean;
	onChange?: (value: number) => void;
}

export function NumberField({ label, helperText, min, max, step = 1, value = 0, disabled = false, onChange }: NumberFieldProps) {
	const [text, setText] = useState(String(value));

	const clamp = (n: number) => {
		let v = n;
		if (min !== undefined) v = Math.max(min, v);
		if (max !== undefined) v = Math.min(max, v);
		return v;
	};

	const commit = (raw: string) => {
		const parsed = parseFloat(raw);
		const clamped = clamp(isNaN(parsed) ? (min ?? 0) : parsed);
		setText(String(clamped));
		onChange?.(clamped);
	};

	const adjust = (delta: number) => {
		const next = clamp((parseFloat(text) || 0) + delta);
		setText(String(next));
		onChange?.(next);
	};

	const iconColor = disabled ? colors.grayMid : colors.text;

	return (
		<View style={styles.container}>
			{label && (
				<Text variant="caption" weight="medium" color="muted">
					{label}
				</Text>
			)}
			<View style={styles.row}>
				<TextInput style={styles.input} value={text} onChangeText={setText} onBlur={() => commit(text)} keyboardType="numeric" editable={!disabled} placeholderTextColor={colors.textMuted} />
				<View style={styles.steppers}>
					<Pressable onPress={() => adjust(-step)} disabled={disabled} hitSlop={8}>
						<Minus size={20} color={iconColor} strokeWidth={1.75} />
					</Pressable>
					<Pressable onPress={() => adjust(step)} disabled={disabled} hitSlop={8}>
						<Plus size={20} color={iconColor} strokeWidth={1.75} />
					</Pressable>
				</View>
			</View>
			<View style={[styles.rule, disabled && { borderBottomColor: colors.grayLight }]} />
			{helperText && (
				<Text variant="caption" color="muted">
					{helperText}
				</Text>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: { gap: 8 },
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingVertical: 4
	},
	input: {
		flex: 1,
		fontSize: 22,
		fontWeight: '500',
		color: colors.text,
		padding: 0
	},
	steppers: { flexDirection: 'row', gap: 16, alignItems: 'center' },
	rule: {
		borderBottomWidth: 1,
		borderBottomColor: colors.grayLight
	}
});
