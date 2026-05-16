import { colors } from '@/lib/tokens';
import { View } from 'react-native';
import { MAX_BAR_HEIGHT, styles, TOTAL_BARS } from './lib';

interface Props {
	count: number;
	selected: boolean;
}

export function IntensityBars({ count, selected }: Props) {
	return (
		<View style={styles.barsContainer}>
			{Array.from({ length: TOTAL_BARS }).map((_, i) => {
				const isActive = i < count;
				const height = ((i + 1) / TOTAL_BARS) * MAX_BAR_HEIGHT;
				const backgroundColor =
					isActive ?
						selected ? colors.accent
						:	colors.surfaceDark
					: selected ? 'rgba(255,255,255,0.2)'
					: colors.grayLight;
				return <View key={i} style={[styles.bar, { height, backgroundColor }]} />;
			})}
		</View>
	);
}
