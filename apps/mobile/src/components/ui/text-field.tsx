import { colors } from '@/lib/tokens';
import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { Text } from './text';

type FieldState = 'default' | 'error';

interface TextFieldProps extends Omit<React.ComponentProps<typeof TextInput>, 'onChange'> {
	state?: FieldState;
	placeholder?: string;
	helperText?: string;
	onChange?: (value: string) => void;
}

export function TextField({ state = 'default', placeholder, helperText, onChange, style, ...props }: TextFieldProps) {
	const [focused, setFocused] = useState(false);

	const onFocus = () => setFocused(true);
	const onBlur = () => setFocused(false);

	const borderColor = state === 'error' ? colors.error : focused ? colors.text : colors.grayLight;
	const borderBottomWidth = state === 'error' || focused ? 1.5 : 1;

	return (
		<View style={styles.container}>
			<TextInput
				style={[styles.input, style]}
				placeholder={placeholder}
				placeholderTextColor={colors.textMuted}
				onFocus={onFocus}
				onBlur={onBlur}
				onChangeText={onChange}
				autoCapitalize="none"
				autoComplete="off"
				autoCorrect={false}
				{...props}
			/>
			<View style={[styles.rule, { borderBottomWidth, borderBottomColor: borderColor }]} />
			{(helperText || state === 'error') && (
				<Text variant="caption" color={state === 'error' ? 'error' : 'muted'} style={styles.helper}>
					{helperText}
				</Text>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: { gap: 8 },
	input: {
		fontSize: 22,
		fontWeight: '500',
		color: colors.text,
		padding: 0,
		paddingVertical: 4
	},
	rule: {
		borderBottomWidth: 1,
		borderBottomColor: colors.grayLight
	},
	helper: { marginTop: 2 }
});
