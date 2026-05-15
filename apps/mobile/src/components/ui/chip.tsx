import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { colors } from '@/lib/tokens';
import { Text } from './text';

type ChipState = 'default' | 'success' | 'error' | 'warning' | 'info' | 'disabled';
type ChipVariant = 'filled' | 'outlined' | 'ghost' | 'link';
type ChipSize = 'sm' | 'md' | 'lg';

interface ChipProps {
	state?: ChipState;
	variant?: ChipVariant;
	size?: ChipSize;
	label?: string;
	startIcon?: LucideIcon;
	endIcon?: LucideIcon;
	selected?: boolean;
	onSelect?: (selected: boolean) => void;
}

const stateFillColors: Record<ChipState, string> = {
	default: colors.accent,
	success: colors.success,
	error: colors.error,
	warning: colors.warning,
	info: colors.info,
	disabled: colors.surface
};

const stateTextColors: Record<ChipState, Record<ChipVariant, string>> = {
	default: { filled: colors.black, outlined: colors.accent, ghost: colors.accent, link: colors.accent },
	success: { filled: colors.white, outlined: colors.success, ghost: colors.success, link: colors.success },
	error: { filled: colors.white, outlined: colors.error, ghost: colors.error, link: colors.error },
	warning: { filled: colors.white, outlined: colors.warning, ghost: colors.warning, link: colors.warning },
	info: { filled: colors.white, outlined: colors.info, ghost: colors.info, link: colors.info },
	disabled: { filled: colors.grayMid, outlined: colors.grayMid, ghost: colors.grayMid, link: colors.grayMid }
};

const sizeConfig: Record<ChipSize, { paddingH: number; paddingV: number; fontSize: number; iconSize: number }> = {
	sm: { paddingH: 8, paddingV: 4, fontSize: 12, iconSize: 12 },
	md: { paddingH: 12, paddingV: 6, fontSize: 14, iconSize: 14 },
	lg: { paddingH: 16, paddingV: 8, fontSize: 16, iconSize: 16 }
};

export function Chip({ state = 'default', variant = 'filled', size = 'md', label, startIcon: StartIcon, endIcon: EndIcon, selected = false, onSelect }: ChipProps) {
	const fillColor = stateFillColors[state];
	const textColor = stateTextColors[state][variant];
	const cfg = sizeConfig[size];

	const containerStyle = [
		styles.base,
		{ paddingHorizontal: cfg.paddingH, paddingVertical: cfg.paddingV },
		variant === 'filled' && { backgroundColor: fillColor },
		variant === 'outlined' && { borderWidth: 1.5, borderColor: fillColor },
		selected && { borderWidth: 2, borderColor: fillColor }
	];

	return (
		<TouchableOpacity style={containerStyle} onPress={() => onSelect?.(!selected)} disabled={state === 'disabled'} activeOpacity={0.8}>
			{StartIcon && <StartIcon size={cfg.iconSize} color={textColor} />}
			{label && (
				<Text weight="semibold" style={{ fontSize: cfg.fontSize, color: textColor }}>
					{label}
				</Text>
			)}
			{EndIcon && <EndIcon size={cfg.iconSize} color={textColor} />}
		</TouchableOpacity>
	);
}

// ─── LevelPill (unchanged) ────────────────────────────────────────────────────

type Level = 'Beginner' | 'Intermediate' | 'Advanced';

const LEVEL_COLORS: Record<Level, string> = {
	Beginner: '#9BE89B',
	Intermediate: colors.accent,
	Advanced: '#FF8585'
};

interface LevelPillProps {
	level: Level;
}

export function LevelPill({ level }: LevelPillProps) {
	return (
		<View style={[pillStyles.pill, { backgroundColor: LEVEL_COLORS[level] ?? colors.accent }]}>
			<Text style={pillStyles.pillText}>{level}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	base: {
		borderRadius: 9999,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		alignSelf: 'flex-start',
		gap: 6
	}
});

const pillStyles = StyleSheet.create({
	pill: { borderRadius: 9999, paddingHorizontal: 12, paddingVertical: 3, alignSelf: 'flex-start' },
	pillText: { fontWeight: '600', fontSize: 14, textAlign: 'center' }
});
