import { colors } from '@/lib/tokens';
import { LucideIcon } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { Text } from './text';

type FieldState = 'default' | 'success' | 'error' | 'warning' | 'info' | 'disabled';
type FieldVariant = 'filled' | 'outlined';

interface TextFieldProps extends Omit<React.ComponentProps<typeof TextInput>, 'onChange'> {
	state?: FieldState;
	variant?: FieldVariant;
	label?: string;
	topCaption?: string | React.ReactNode;
	bottomCaption?: string | React.ReactNode;
	errorMessage?: string | null;
	leading?: LucideIcon | React.ReactNode;
	trailing?: LucideIcon | React.ReactNode;
	onChange?: (value: string) => void;
}

const stateAccentColors: Record<FieldState, string> = {
	default: colors.text,
	success: colors.success,
	error: colors.error,
	warning: colors.warning,
	info: colors.info,
	disabled: colors.grayMid
};

function renderAdornment(adornment: LucideIcon | React.ReactNode, color: string): React.ReactNode {
	if (typeof adornment === 'function') {
		const Icon = adornment as LucideIcon;
		return <Icon size={18} color={color} />;
	}
	return adornment as React.ReactNode;
}

function Caption({ value }: { value: string | React.ReactNode }) {
	if (typeof value === 'string')
		return (
			<Text variant="caption" color="muted">
				{value}
			</Text>
		);
	return <>{value}</>;
}

export function TextField({ state = 'default', variant = 'filled', label, topCaption, bottomCaption, errorMessage, leading, trailing, onChange, style, ...props }: TextFieldProps) {
	const accentColor = stateAccentColors[state];
	const isDisabled = state === 'disabled';
	const showBorder = state !== 'default' && state !== 'disabled';
	const bgColor = variant === 'filled' ? colors.surface : colors.white;
	const defaultBorderColor = variant === 'outlined' ? colors.grayLight : 'transparent';
	const borderColor = showBorder ? accentColor : defaultBorderColor;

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

			<View style={[styles.inputContainer, { backgroundColor: bgColor, borderColor }]}>
				{leading ?
					<View style={styles.adornment}>{renderAdornment(leading, accentColor)}</View>
				:	null}
				<TextInput
					style={[styles.input, { color: isDisabled ? colors.grayMid : colors.text }, style]}
					placeholderTextColor={colors.grayMid}
					editable={!isDisabled}
					onChangeText={onChange}
					autoCapitalize="none"
					autoComplete="off"
					autoCorrect={false}
					{...props}
				/>
				{trailing ?
					<View style={styles.adornment}>{renderAdornment(trailing, accentColor)}</View>
				:	null}
			</View>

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
	inputContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		borderRadius: 12,
		paddingHorizontal: 14,
		paddingVertical: 14,
		borderWidth: 1.5
	},
	input: { flex: 1, fontSize: 15, fontFamily: 'DMSans-Regular', padding: 0 },
	adornment: { marginHorizontal: 4 }
});
