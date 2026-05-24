import React from 'react';
import { FlexAlignType, View, ViewStyle } from 'react-native';

type JustifyContent = 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';

// ─── Row ─────────────────────────────────────────────────────────────────────

interface RowProps {
	gap?: number;
	align?: FlexAlignType;
	justify?: JustifyContent;
	wrap?: boolean;
	flex?: number;
	children?: React.ReactNode;
	style?: ViewStyle;
}

export function Row({ gap, align = 'center', justify = 'flex-start', wrap = false, flex, children, style }: RowProps) {
	return (
		<View
			style={[
				{
					flexDirection: 'row',
					alignItems: align,
					justifyContent: justify,
					flexWrap: wrap ? 'wrap' : 'nowrap',
					gap,
					flex,
				},
				style,
			]}
		>
			{children}
		</View>
	);
}

// ─── Column ──────────────────────────────────────────────────────────────────

interface ColumnProps {
	gap?: number;
	align?: FlexAlignType;
	justify?: JustifyContent;
	flex?: number;
	children?: React.ReactNode;
	style?: ViewStyle;
}

export function Column({ gap, align = 'stretch', justify = 'flex-start', flex, children, style }: ColumnProps) {
	return (
		<View
			style={[
				{
					flexDirection: 'column',
					alignItems: align,
					justifyContent: justify,
					gap,
					flex,
				},
				style,
			]}
		>
			{children}
		</View>
	);
}

// ─── Grid ─────────────────────────────────────────────────────────────────────

interface GridProps {
	columns?: number;
	gap?: number;
	rowGap?: number;
	columnGap?: number;
	children?: React.ReactNode;
	style?: ViewStyle;
}

export function Grid({ columns = 2, gap = 0, rowGap, columnGap, children, style }: GridProps) {
	const [containerWidth, setContainerWidth] = React.useState(0);

	const colGap = columnGap ?? gap;
	const itemWidth = containerWidth > 0 ? (containerWidth - colGap * (columns - 1)) / columns : 0;

	return (
		<View
			style={[{ flexDirection: 'row', flexWrap: 'wrap', rowGap: rowGap ?? gap, columnGap: colGap }, style]}
			onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
		>
			{itemWidth > 0
				? React.Children.map(children, (child) =>
						child != null ? <View style={{ width: itemWidth }}>{child}</View> : null
					)
				: null}
		</View>
	);
}
