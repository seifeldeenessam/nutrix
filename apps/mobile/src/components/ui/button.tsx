import { colors } from '@/lib/tokens';
import { LucideIcon } from 'lucide-react-native';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Text } from './text';

type ButtonVariant = 'filled' | 'outlined' | 'tinted' | 'ghost' | 'text';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon-sm' | 'icon-md' | 'icon-lg';

interface Props {
	variant?: ButtonVariant;
	size?: ButtonSize;
	label?: string;
	startIcon?: LucideIcon;
	endIcon?: LucideIcon;
	loading?: boolean;
	disabled?: boolean;
	fullWidth?: boolean;
	onPress?: () => void;
}

type RegularSize = { paddingH: number; paddingV: number; fontSize: number; iconSize: number };
type IconSize = { wh: number; iconSize: number };
type SizeConfig = RegularSize | IconSize;

const sizeConfig: Record<ButtonSize, SizeConfig> = {
	'sm': { paddingH: 18, paddingV: 10, fontSize: 13, iconSize: 16 },
	'md': { paddingH: 24, paddingV: 14, fontSize: 15, iconSize: 18 },
	'lg': { paddingH: 32, paddingV: 16, fontSize: 16, iconSize: 20 },
	'icon-sm': { wh: 40, iconSize: 18 },
	'icon-md': { wh: 44, iconSize: 20 },
	'icon-lg': { wh: 48, iconSize: 20 }
};

function isIconSize(cfg: SizeConfig): cfg is IconSize {
	return 'wh' in cfg;
}

export function Button({ variant = 'filled', size = 'md', label, startIcon: StartIcon, endIcon: EndIcon, loading = false, disabled = false, fullWidth = false, onPress }: Props) {
	const cfg = sizeConfig[size];
	const isDisabled = disabled || loading;
	const iconOnly = isIconSize(cfg);

	let bgColor: string | undefined;
	let textColor: string;
	let borderWidth = 0;
	let borderColor: string | undefined;

	if (isDisabled && variant === 'filled') {
		bgColor = '#D4D4D4';
		textColor = colors.white;
	} else {
		switch (variant) {
			case 'filled':
				bgColor = colors.text;
				textColor = colors.white;
				break;
			case 'outlined':
				textColor = isDisabled ? colors.grayMid : colors.text;
				borderWidth = 1.5;
				borderColor = isDisabled ? colors.grayLight : colors.text;
				break;
			case 'tinted':
				bgColor = colors.backgroundAlt;
				textColor = isDisabled ? colors.grayMid : colors.text;
				break;
			case 'ghost':
			case 'text':
			default:
				textColor = isDisabled ? colors.grayMid : colors.text;
				break;
		}
	}

	const iconSize = cfg.iconSize;

	const content =
		loading ?
			<ActivityIndicator color={textColor} size="small" />
		:	<>
				{StartIcon && <StartIcon size={iconSize} color={textColor} strokeWidth={1.75} />}
				{label && !iconOnly && (
					<Text weight="bold" style={{ fontSize: (cfg as RegularSize).fontSize, color: textColor, textDecorationLine: variant === 'text' ? 'underline' : 'none' }}>
						{label}
					</Text>
				)}
				{EndIcon && <EndIcon size={iconSize} color={textColor} strokeWidth={1.75} />}
			</>;

	return (
		<View style={{ alignSelf: fullWidth ? 'stretch' : 'flex-start' }}>
			<Pressable
				onPress={onPress}
				disabled={isDisabled}
				style={[
					styles.base,
					iconOnly ? { width: (cfg as IconSize).wh, height: (cfg as IconSize).wh }
					: variant !== 'text' ? { paddingHorizontal: (cfg as RegularSize).paddingH, paddingVertical: (cfg as RegularSize).paddingV }
					: {},
					bgColor ? { backgroundColor: bgColor } : {},
					borderWidth ? { borderWidth, borderColor } : {}
				]}
			>
				{content}
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	base: {
		borderRadius: 999,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 6
	}
});
