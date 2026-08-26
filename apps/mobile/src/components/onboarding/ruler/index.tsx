import { Column, Row } from '@/components/ui/layout';
import { Text } from '@/components/ui/text';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { RULER_HEIGHT, stepsCount, styles, TICK_SPACING, tickHeight } from './lib';

interface Props {
	value: number;
	onChange: (value: number) => void;
	min: number;
	max: number;
	orientation?: 'horizontal' | 'vertical';
	step?: number;
	unit?: string;
	caption?: string;
}

export function Ruler({ value, onChange, min, max, step = 1, unit, caption }: Props) {
	const scrollRef = React.useRef<ScrollView>(null);
	const debounceRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
	const [containerWidth, setContainerWidth] = React.useState(0);

	const totalSteps = stepsCount(min, max, step);
	const totalWidth = totalSteps * TICK_SPACING;

	React.useEffect(() => {
		if (containerWidth === 0) return;
		const idx = Math.round((value - min) / step);
		const x = idx * TICK_SPACING - containerWidth / 2 + TICK_SPACING / 2;
		scrollRef.current?.scrollTo({ x: Math.max(0, x), animated: false });
	}, [containerWidth]);

	function handleScrollEnd(e: { nativeEvent: { contentOffset: { x: number } } }) {
		const x = e.nativeEvent.contentOffset.x;
		if (debounceRef.current) clearTimeout(debounceRef.current);
		debounceRef.current = setTimeout(() => {
			const centerX = x + containerWidth / 2 - TICK_SPACING / 2;
			const idx = Math.round(centerX / TICK_SPACING);
			const clamped = Math.max(0, Math.min(totalSteps, idx));
			const raw = min + clamped * step;
			const rounded = Math.round(raw / step) * step;
			onChange(parseFloat(rounded.toFixed(step < 1 ? 1 : 0)));
		}, 80);
	}

	const ticks = Array.from({ length: totalSteps + 1 }, (_, i) => i);
	const sidePad = containerWidth > 0 ? containerWidth / 2 - TICK_SPACING / 2 : 0;

	return (
		<View style={styles.wrapper} onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}>
			<Row justify="center" align="baseline" gap={4}>
				<Text weight="extrabold" style={styles.valueText}>
					{value}
				</Text>
				{unit && (
					<Text color="muted" style={styles.valueUnit}>
						{unit}
					</Text>
				)}
			</Row>

			<Column style={styles.scrollContainer}>
				<View pointerEvents="none" style={styles.pointer} />
				<ScrollView
					ref={scrollRef}
					horizontal
					showsHorizontalScrollIndicator={false}
					snapToInterval={TICK_SPACING}
					decelerationRate="fast"
					onMomentumScrollEnd={handleScrollEnd}
					onScrollEndDrag={handleScrollEnd}
					contentContainerStyle={{ paddingHorizontal: sidePad }}
					style={styles.scroll}
				>
					<Row align="flex-end" gap={TICK_SPACING - 1} style={{ width: totalWidth + TICK_SPACING }}>
						{ticks.map((i) => {
							const h = tickHeight(i, step);
							return <View key={i} style={[styles.tick, { height: h, marginTop: RULER_HEIGHT - h }]} />;
						})}
					</Row>
				</ScrollView>
			</Column>

			{caption && (
				<Text variant="caption" color="muted">
					{caption}
				</Text>
			)}
		</View>
	);
}
