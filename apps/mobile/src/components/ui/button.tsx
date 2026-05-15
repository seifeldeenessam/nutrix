import { colors } from '@/lib/tokens';
import { LucideIcon } from 'lucide-react-native';
import React from 'react';
import { ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from './text';

type ButtonState = 'default' | 'accent' | 'success' | 'error' | 'warning' | 'info' | 'disabled';
type ButtonVariant = 'filled' | 'outlined' | 'ghost' | 'link';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon-sm' | 'icon-md' | 'icon-lg';

interface Props {
	state?: ButtonState;
	variant?: ButtonVariant;
	size?: ButtonSize;
	label?: string;
	startIcon?: LucideIcon;
	endIcon?: LucideIcon;
	loading?: boolean;
	onPress?: () => void;
}

const stateFillColors: Record<ButtonState, string> = {
	default: colors.text,
	accent: colors.accent,
	success: colors.success,
	error: colors.error,
	warning: colors.warning,
	info: colors.info,
	disabled: colors.surface
};

const stateTextColors: Record<ButtonState, Record<ButtonVariant, string>> = {
	default: { filled: colors.background, outlined: colors.text, ghost: colors.text, link: colors.text },
	accent: { filled: colors.text, outlined: colors.accent, ghost: colors.accent, link: colors.accent },
	success: { filled: colors.white, outlined: colors.success, ghost: colors.success, link: colors.success },
	error: { filled: colors.white, outlined: colors.error, ghost: colors.error, link: colors.error },
	warning: { filled: colors.white, outlined: colors.warning, ghost: colors.warning, link: colors.warning },
	info: { filled: colors.white, outlined: colors.info, ghost: colors.info, link: colors.info },
	disabled: { filled: colors.grayMid, outlined: colors.grayMid, ghost: colors.grayMid, link: colors.grayMid }
};

type RegularSize = { paddingH: number; paddingV: number; fontSize: number; iconSize: number };
type IconSize = { wh: number; iconSize: number };
type SizeConfig = RegularSize | IconSize;

const sizeConfig: Record<ButtonSize, SizeConfig> = {
	'sm': { paddingH: 12, paddingV: 8, fontSize: 13, iconSize: 14 },
	'md': { paddingH: 16, paddingV: 12, fontSize: 15, iconSize: 16 },
	'lg': { paddingH: 20, paddingV: 16, fontSize: 17, iconSize: 18 },
	'icon-sm': { wh: 32, iconSize: 16 },
	'icon-md': { wh: 40, iconSize: 20 },
	'icon-lg': { wh: 48, iconSize: 24 }
};

function isIconSize(cfg: SizeConfig): cfg is IconSize {
	return 'wh' in cfg;
}

export function Button({ state = 'default', variant = 'filled', size = 'md', label, startIcon: StartIcon, endIcon: EndIcon, loading = false, onPress }: Props) {
	const effectiveState = loading || state === 'disabled' ? 'disabled' : state;
	const fillColor = stateFillColors[effectiveState];
	const textColor = stateTextColors[effectiveState][variant];
	const cfg = sizeConfig[size];
	const iconOnly = isIconSize(cfg);

	const containerStyle = [
		styles.base,
		variant === 'filled' && { backgroundColor: fillColor },
		variant === 'outlined' && { borderWidth: 1.5, borderColor: fillColor },
		iconOnly ? { width: (cfg as IconSize).wh, height: (cfg as IconSize).wh }
		: variant === 'link' ? {}
		: { paddingHorizontal: (cfg as RegularSize).paddingH, paddingVertical: (cfg as RegularSize).paddingV }
	];

	if (loading) {
		return (
			<TouchableOpacity style={containerStyle} disabled activeOpacity={0.8}>
				<ActivityIndicator color={textColor} size="small" />
			</TouchableOpacity>
		);
	}

	return (
		<TouchableOpacity style={containerStyle} onPress={onPress} disabled={effectiveState === 'disabled'} activeOpacity={0.8}>
			{StartIcon && <StartIcon size={cfg.iconSize} color={textColor} />}
			{label && (
				<Text weight="semibold" style={{ fontSize: iconOnly ? undefined : (cfg as RegularSize).fontSize, color: textColor }}>
					{label}
				</Text>
			)}
			{EndIcon && <EndIcon size={cfg.iconSize} color={textColor} />}
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	base: {
		borderRadius: 12,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 8
	}
});
