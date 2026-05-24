import { colors } from '@/lib/tokens';
import { useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, View } from 'react-native';
import { Text } from './text';

interface SegmentedOption {
	label: string;
	value: string;
}

interface SegmentedProps {
	options: SegmentedOption[];
	value: string;
	onChange: (value: string) => void;
}

export function Segmented({ options, value, onChange }: SegmentedProps) {
	const [trackWidth, setTrackWidth] = useState(0);
	const activeIndex = options.findIndex((o) => o.value === value);

	const segmentWidth = trackWidth > 0 ? (trackWidth - 8) / options.length : 0;

	const handleLayout = (e: LayoutChangeEvent) => {
		setTrackWidth(e.nativeEvent.layout.width);
	};

	return (
		<View style={styles.track} onLayout={handleLayout}>
			{segmentWidth > 0 && (
				<View style={[styles.thumb, { width: segmentWidth, transform: [{ translateX: activeIndex * segmentWidth }] }]} />
			)}
			{options.map((opt, i) => (
				<Pressable key={opt.value} style={[styles.segment, { width: segmentWidth }]} onPress={() => onChange(options[i].value)}>
					<Text style={[styles.label, { color: opt.value === value ? colors.text : colors.textTertiary }]}>{opt.label}</Text>
				</Pressable>
			))}
		</View>
	);
}

const styles = StyleSheet.create({
	track: {
		flexDirection: 'row',
		backgroundColor: colors.backgroundAlt,
		borderRadius: 999,
		padding: 4,
		position: 'relative'
	},
	thumb: {
		position: 'absolute',
		top: 4,
		left: 4,
		bottom: 4,
		borderRadius: 999,
		backgroundColor: colors.white,
		shadowColor: '#0A0A0A',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.04,
		shadowRadius: 2,
		elevation: 1
	},
	segment: {
		paddingVertical: 10,
		alignItems: 'center',
		justifyContent: 'center'
	},
	label: {
		fontSize: 14,
		fontWeight: '600'
	}
});
