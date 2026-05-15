import { colors } from '@/lib/tokens';
import React from 'react';
import { Text as RNText } from 'react-native';

type TextVariant = 'caption' | 'body' | 'subtitle' | 'subheading' | 'heading' | 'title';
type TextColor = 'default' | 'success' | 'error' | 'warning' | 'info' | 'muted';
type TextWeight = 'extralight' | 'light' | 'regular' | 'normal' | 'semibold' | 'bold' | 'extrabold';

interface Props extends React.ComponentProps<typeof RNText> {
	variant?: TextVariant;
	color?: TextColor;
	weight?: TextWeight;
}

const weightToFamily: Record<TextWeight, string> = {
	extralight: 'DMSans-ExtraLight',
	light: 'DMSans-Light',
	regular: 'DMSans-Regular',
	normal: 'DMSans-Regular',
	semibold: 'DMSans-SemiBold',
	bold: 'DMSans-Bold',
	extrabold: 'DMSans-ExtraBold'
};

const variantDefaults: Record<TextVariant, { fontSize: number; weight: TextWeight }> = {
	caption: { fontSize: 12, weight: 'regular' },
	body: { fontSize: 15, weight: 'regular' },
	subtitle: { fontSize: 16, weight: 'regular' },
	subheading: { fontSize: 18, weight: 'semibold' },
	heading: { fontSize: 22, weight: 'bold' },
	title: { fontSize: 28, weight: 'bold' }
};

const colorMap: Record<TextColor, string> = {
	default: colors.text,
	success: colors.success,
	error: colors.error,
	warning: colors.warning,
	info: colors.info,
	muted: colors.textMuted
};

export function Text({ variant = 'body', color = 'default', weight, style, ...props }: Props) {
	const def = variantDefaults[variant];
	const resolvedWeight = weight ?? def.weight;
	return <RNText style={[{ fontSize: def.fontSize, fontFamily: weightToFamily[resolvedWeight], color: colorMap[color] }, style]} {...props} />;
}
