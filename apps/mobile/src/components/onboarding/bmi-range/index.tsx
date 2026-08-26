import { Card } from '@/components/ui/card';
import { Column, Row } from '@/components/ui/layout';
import { Text } from '@/components/ui/text';
import React from 'react';
import { LayoutChangeEvent, View } from 'react-native';
import { BMI_MIN, BMI_RANGE, BMI_SEGMENTS, getBmiCategory, styles } from './lib';

interface Props {
	value: number;
}

export default function BMIRange({ value }: Props) {
	const [barWidth, setBarWidth] = React.useState<number>(0);

	const category = getBmiCategory(value);
	const indicatorX = Math.min(Math.max(((value - BMI_MIN) / BMI_RANGE) * barWidth, 0), barWidth);

	function handleBarLayout(e: LayoutChangeEvent) {
		setBarWidth(e.nativeEvent.layout.width);
	}

	return (
		<Card>
			<Row align="center" justify="space-between">
				<Text color="muted" style={styles.bmiValue}>
					BMI {value.toFixed(1)}
				</Text>
				<Text style={[styles.bmiCategory, { color: category.color }]}>{category.label}</Text>
			</Row>

			<View style={styles.barWrapper} onLayout={handleBarLayout}>
				{barWidth > 0 && <View style={[styles.indicator, { left: indicatorX - 5 }]} />}
				<Row style={styles.barRow}>
					{BMI_SEGMENTS.map((seg, i) => {
						const widthPct = ((seg.end - seg.start) / BMI_RANGE) * 100;
						return (
							<View
								key={seg.label}
								style={[
									styles.barSegment,
									{ width: `${widthPct}%`, backgroundColor: seg.color },
									i === 0 && styles.barSegmentFirst,
									i === BMI_SEGMENTS.length - 1 && styles.barSegmentLast
								]}
							/>
						);
					})}
				</Row>
			</View>
		</Card>
	);
}
