import { colors } from '@/lib/tokens';
import React from 'react';
import { Text as RNText, TextStyle } from 'react-native';

type TextVariant = 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'body-sm' | 'caption' | 'overline';
type TextColor = 'default' | 'muted' | 'subtle' | 'inverse' | 'error';
type TextWeight = 'extralight' | 'light' | 'regular' | 'medium' | 'semibold' | 'bold' | 'extrabold';

interface Props extends React.ComponentProps<typeof RNText> {
	variant?: TextVariant;
	color?: TextColor;
	weight?: TextWeight;
	lineHeight?: number;
}

const variantDefaults: Record<TextVariant, { fontSize: number; weight: TextWeight; textTransform?: TextStyle['textTransform'] }> = {
	'display': { fontSize: 44, weight: 'extrabold' },
	'h1': { fontSize: 32, weight: 'extrabold' },
	'h2': { fontSize: 24, weight: 'bold' },
	'h3': { fontSize: 20, weight: 'semibold' },
	'body': { fontSize: 16, weight: 'regular' },
	'body-sm': { fontSize: 14, weight: 'regular' },
	'caption': { fontSize: 12, weight: 'medium' },
	'overline': { fontSize: 11, weight: 'semibold', textTransform: 'uppercase' }
};

const weightValues: Record<TextWeight, TextStyle['fontWeight']> = {
	extralight: '200',
	light: '300',
	regular: '400',
	medium: '500',
	semibold: '600',
	bold: '700',
	extrabold: '800'
};

const colorMap: Record<TextColor, string> = {
	default: colors.text,
	muted: colors.textTertiary,
	subtle: colors.textMuted,
	inverse: colors.white,
	error: colors.error
};

export function Text({ variant = 'body', color = 'default', weight, lineHeight, style, ...props }: Props) {
	const def = variantDefaults[variant];
	const resolvedWeight = weight ?? def.weight;
	return (
		<RNText
			style={[{ fontSize: def.fontSize, fontFamily: 'Manrope', fontWeight: weightValues[resolvedWeight], textTransform: def.textTransform, color: colorMap[color], lineHeight }, style]}
			{...props}
		/>
	);
}
